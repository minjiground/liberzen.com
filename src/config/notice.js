// 홈 첫 진입 시 보여주는 리뉴얼 안내 팝업.
// 기간이 지나면 자동으로 안 뜬다. 끄려면 enabled를 false로.
export const RENEWAL_NOTICE = {
  enabled: true,
  id: 'renewal-2026', // 문구를 바꿔 다시 보여주고 싶으면 id도 바꾼다
  until: '2026-12-31', // 이 날짜(포함)까지만 노출
};
