// ───────────────────────────────────────────────────────────────
// 매년 새 컬렉션 공개 시 할 일 (README "연간 업데이트" 참고)
//   1. Airtable에 연도 이름의 테이블 추가 (필드: month, img)
//   2. src/assets/covers/<연도>.jpg 대표 이미지 추가
//   3. src/config/years.js 의 CURRENT_YEAR 값을 올리기
// ───────────────────────────────────────────────────────────────
import { CURRENT_YEAR, FIRST_YEAR } from './years.js';

export { CURRENT_YEAR, FIRST_YEAR };

// 최신 연도부터 내림차순
export const YEARS = Array.from(
  { length: CURRENT_YEAR - FIRST_YEAR + 1 },
  (_, i) => CURRENT_YEAR - i
);

export const isValidYear = (year) => YEARS.includes(Number(year));

// src/assets/covers/2025.jpg → { 2025: '/assets/2025-xxxx.jpg' }
const coverModules = import.meta.glob('../assets/covers/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
});
export const COVERS = Object.fromEntries(
  Object.entries(coverModules).map(([path, src]) => [
    Number(path.match(/(\d{4})\.\w+$/)[1]),
    src,
  ])
);

// 메인 화면에 보여줄 최근 컬렉션 3개 (대표 이미지가 있는 연도만)
export const FEATURED_COLLECTIONS = YEARS.filter((year) => COVERS[year])
  .slice(0, 3)
  .map((year) => ({ year, cover: COVERS[year] }));
