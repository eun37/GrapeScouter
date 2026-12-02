# 과자 환산기

메이플스토리 전투력을 포도/콩 단위로 환산하는 사이트. (Vite + React, Vercel Functions, Supabase)

## 구조
- `src/` — React 프론트엔드. Nexon API는 직접 호출하지 않고 `/api/*`만 호출합니다.
- `api/character.js` — 캐릭터명 → 전투력/이미지 (Nexon API, 서버 키 사용)
- `api/reference.js` — 기준 전투력(1포도, 1콩) 조회
- `api/_lib/reference.js` — 기준 전투력이 3분(TTL) 지났으면, 요청 하나가 Nexon에서 새로 받아 DB 갱신
- `supabase/schema.sql` — `reference_power` 테이블

## 설정
1. Supabase SQL Editor에서 `supabase/schema.sql` 실행
2. Vercel 환경변수 등록: `.env.example` 참고 (`NEXON_API_KEY`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`)
   (기준 전투력은 첫 요청 때 자동으로 채워집니다)

## 개발
- `npm install`
- 프론트만: `npm run dev` (※ `/api`는 동작하지 않음)
- 함수까지 함께: `vercel dev` (`.env.local`에 환경변수 필요)
