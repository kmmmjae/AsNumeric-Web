# AsNumeric

한국어 공식 홈페이지. Node.js 22 이상에서 별도 패키지 설치 없이 실행합니다.

- `npm run dev`로 빌드하고 http://127.0.0.1:4173 에서 확인합니다. 수정 후 다시 실행합니다.
- `npm run build`로 정적 배포 파일을 `dist/`에 생성합니다.
- `npm run preview`로 기존 빌드를 확인합니다.

## 설정

`site.config.mjs`의 `contact`는 문의 이메일입니다. 사이트 주소는 `SITE_URL` 환경변수, Render의 `RENDER_EXTERNAL_URL` 순으로 적용합니다. 도메인을 연결하면 `SITE_URL`에 HTTPS 주소를 지정하고 다시 빌드합니다. 주소를 설정하면 canonical, 공유 이미지 주소와 사이트맵에 반영됩니다.

Render 정적 사이트는 `asnumeric-launch` 브랜치에서 `npm run build`를 실행하고 `dist`를 배포합니다. 변경 사항을 공개하려면 해당 브랜치를 푸시하고 수동으로 배포합니다.

## 콘텐츠와 자산

`content/ko.mjs`에서 문구를 관리합니다. 번역을 추가할 때는 동일한 구조의 `content/en.mjs`를 만들고 `site.config.mjs`의 `locales`에 `en`을 추가합니다. 기본 경로는 `/`, 추가 언어는 `/en/` 등입니다. 공유 이미지와 그림 속 라벨도 언어에 맞게 확인합니다.

`public/numeric.woff2`는 Pretendard Variable 1.3.9에서 사이트에 쓰는 글자와 기본 라틴 문자를 추려 이름을 Numeric으로 변경한 글꼴입니다. 원본 라이선스는 `public/OFL.txt`에 있습니다. 추가 문자에는 시스템 글꼴을 사용합니다. 로고는 기존 AsNumeric 원본을 바탕으로 벡터화했습니다. `public/headphones.webp`는 가상 상품을 표현한 AI 생성 이미지입니다. 공유 이미지는 `public/share.png`에 있습니다.

헤드폰 실험 예시는 `content/ko.mjs`의 `demo`에서 관리합니다. 두 시안의 선택과 추천은 설명을 위해 작성한 가상 사례입니다. `public/ui.js`가 선택한 시안을 화면에 표시합니다.
