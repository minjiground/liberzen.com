// GET /api/collection/:year
// Airtable 토큰을 서버에만 두고, 연도별 컬렉션을 정리된 형태로 돌려주는 프록시.
// 필요한 Netlify 환경변수: AIRTABLE_TOKEN (읽기 전용 Personal Access Token)

const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID ?? 'app1szHXcA5oPa7Pk';
const YEAR_PATTERN = /^\d{4}$/;

// Airtable 첨부파일 URL은 응답 후 약 2시간 뒤 만료되므로 캐시는 그보다 충분히 짧게 둔다.
const CACHE_OK = {
  'Cache-Control': 'public, max-age=300',
  'Netlify-CDN-Cache-Control': 'public, max-age=1800, stale-while-revalidate=600',
};
const CACHE_NOT_FOUND = {
  'Cache-Control': 'public, max-age=300',
  'Netlify-CDN-Cache-Control': 'public, max-age=300',
};

const json = (body, status, headers = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers },
  });

export const toMonths = (records) =>
  records
    .filter((record) => Array.isArray(record.fields?.img))
    .map((record) => ({
      id: record.id,
      month: Number(record.fields.month),
      images: record.fields.img.map((img) => ({
        id: img.id,
        name: img.filename,
        url: img.url,
        thumb: img.thumbnails?.large?.url ?? img.url,
      })),
    }))
    .sort((a, b) => a.month - b.month);

// 연도 테이블이 없으면 null
const fetchAllRecords = async (year, token) => {
  const records = [];
  let offset;
  do {
    const url = new URL(`https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${year}`);
    if (offset) url.searchParams.set('offset', offset);

    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    if (res.status === 404 || res.status === 403) {
      // 403은 "테이블 없음"일 수도, 토큰 권한 문제일 수도 있어 로그로 남긴다.
      console.warn(`Airtable ${res.status} for table "${year}"`);
      return null;
    }
    if (!res.ok) throw new Error(`Airtable responded ${res.status}`);

    const page = await res.json();
    records.push(...page.records);
    offset = page.offset;
  } while (offset);
  return records;
};

export default async (req, context) => {
  const year = context.params?.year;
  if (!YEAR_PATTERN.test(year ?? '')) {
    return json({ error: 'invalid year' }, 400);
  }

  const token = process.env.AIRTABLE_TOKEN;
  if (!token) {
    console.error('AIRTABLE_TOKEN is not set');
    return json({ error: 'server misconfigured' }, 500);
  }

  try {
    const records = await fetchAllRecords(year, token);
    if (!records) return json({ year, months: [] }, 404, CACHE_NOT_FOUND);
    return json({ year, months: toMonths(records) }, 200, CACHE_OK);
  } catch (error) {
    console.error(error);
    return json({ error: 'upstream error' }, 502);
  }
};

export const config = { path: '/api/collection/:year' };
