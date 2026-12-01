# JAY DOT 브랜드 페이지

비개발자를 위한 AI 만들기 클래스 · 강의 문의 랜딩 페이지.

- 정적 사이트: `index.html`, `style.css`, `app.js`, `config.js`
- 배포: Vercel (GitHub `main` 브랜치에 push하면 자동 배포)
- 신청/문의 저장: Supabase `public.leads` 테이블

## 신청/문의 확인 방법
Supabase 대시보드 → 프로젝트 `jaydot-brand` → Table Editor → `leads`

| 컬럼 | 설명 |
|---|---|
| type | waitlist(클래스 대기자), free_class(무료 특강 알림), free_guide(무료 가이드), inquiry(강의·출강·코칭 문의), collab(협업) |
| name, email, sns | 신청자 정보 |
| interests, level, message | 관심 주제, AI 경험, 메시지 |
| source | 유입 경로 (`?src=threads` 같은 URL 파라미터 또는 referrer) |
| status | new → contacted → enrolled → closed (직접 변경해서 관리) |

## 유입 경로 추적 링크
- Threads 프로필: `https://<도메인>/?src=threads`
- Instagram 프로필: `https://<도메인>/?src=instagram`
- 특정 유형으로 바로 열기: `?type=inquiry`, `?type=free_guide`

## 보안
`config.js`의 키는 Supabase **publishable key**로 브라우저 공개용입니다.
`leads` 테이블은 RLS가 켜져 있어 익명 사용자는 **추가(INSERT)만** 가능하고 조회/수정/삭제는 불가합니다.
