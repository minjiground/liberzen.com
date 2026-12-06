// 연도별 컬렉션 조회. 테이블이 없는 연도는 빈 배열.
export const fetchCollection = async (year, signal) => {
  const res = await fetch(`/api/collection/${year}`, { signal });
  if (res.status === 404) return [];
  if (!res.ok) throw new Error(`Failed to load collection ${year}: ${res.status}`);
  const { months } = await res.json();
  return months;
};
