# Liberzen

## 프로젝트 소개
Liberzen은 자유로운 정신을 추구하는 브랜드로, 화려한 패션을 통해 개성과 자유를 표현합니다. 
이 프로젝트는 독학으로 시작한 옷 쇼핑몰 웹사이트로, 기술적인 성장과 동시에 협업과 고객 요구 사항을 이해하는 능력을 키워주는 소중한 경험이었습니다.

## 서비스
[Liberzen.com](https://www.liberzen.com/)

## 프로젝트 제작 기간
September 14, 2021 → December 29, 2021

## 사용한 기술 스택
- React 19 + Vite
- React Router
- styled-components
- Netlify Functions (Airtable 프록시)
- Vitest + Testing Library

## 담당한 파트
- React를 이용한 웹 애플리케이션 개발
- styled-components를 이용한 스타일링
- Serverless 아키텍처를 활용한 데이터 관리
- 웹 페이지 구성
    - 홈페이지, 브랜드 동영상 페이지, 제품 목록 페이지, 브랜드 소개 페이지, 연도별 제품 페이지, 연락처 페이지 등 다양한 페이지 구성
- 기능 구현
    - 동영상 용량 경량화로 웹사이트 성능 향상
    - 이미지 처리를 위한 서버리스 아키텍처 도입으로 월별 이미지 관리
    - React 기반 UI 구현
    - 시각적인 아이템 표현을 위해 grid 및 list view 구현

## 프로젝트 협업 구조
페어 프로그래밍으로서의 프로젝트 진행은 지식 공유, 코드 품질 향상, 의사소통 강화, 집중력 및 생산성 향상에 크게 기여했습니다. 
프로젝트 진행 중 배운 교훈으로는 리더십 교체, 비판 및 피드백 수용, 타협과 협력 능력 향상이 있었습니다.

airtable 계정 참고 : kmt000529@gmail.com

---

## 운영 가이드

### 구조
```
브라우저 ──> /api/collection/:year (Netlify Function) ──> Airtable
```
- Airtable 토큰은 Netlify 함수([netlify/functions/collection.mjs](netlify/functions/collection.mjs))에만 있고, 브라우저 번들에는 들어가지 않습니다.
- 함수 응답은 Netlify CDN에 30분 캐시됩니다 (Airtable 첨부파일 URL이 약 2시간 뒤 만료되기 때문에 그보다 짧게 설정).

### Netlify 환경변수
| 이름 | 설명 |
|---|---|
| `AIRTABLE_TOKEN` | Airtable Personal Access Token. **scope는 `data.records:read`만, base는 리버젠 base 하나만** 허용 |
| `AIRTABLE_BASE_ID` | (선택) 기본값 `app1szHXcA5oPa7Pk` |

### 연간 업데이트 (새 컬렉션 공개)
1. Airtable에 연도 이름의 테이블 추가 (예: `2026`, 필드 `month`, `img`)
2. 대표 이미지를 `src/assets/covers/2026.jpg`로 추가
3. [src/config/years.js](src/config/years.js)의 `CURRENT_YEAR`를 `2026`으로 변경
4. (선택) 카카오톡 등 공유 미리보기 이미지를 `public/og/shop-2026.jpg`(1200×630)로 추가. 없으면 기본 공유 이미지를 사용

메뉴, 연도 목록, 메인 컬렉션 카드, "All Collections" 링크는 모두 자동으로 따라갑니다.

### 로컬 개발
```bash
npm install
npm run dev      # /api 요청은 배포된 www.liberzen.com으로 프록시 (토큰 불필요)
npm test         # 테스트
npm run build    # dist/ 생성
```
로컬에서 함수까지 직접 돌리려면 `.env`에 `AIRTABLE_TOKEN`을 넣고 `npx netlify-cli dev`를 사용합니다.

### 동영상 교체 시
홈 영상은 첫 화면에서 바로 재생되므로 1~2MB 이하를 권장합니다.
```bash
ffmpeg -i input.mp4 -vf "scale=1280:-2" -c:v libx264 -crf 28 -preset slow \
  -c:a aac -b:a 96k -movflags +faststart src/assets/liberzen.mp4
```
