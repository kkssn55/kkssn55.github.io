# 원스토어 H5 Game SDK v1.2.0 연동 메모

원본: `ashbell_web_myzak_1.0.7.zip` (마이작 웹 포털용 zip, 1,448파일)을 바탕으로 원스토어 웹뷰용으로 최소 수정했다.
게임 데이터·에셋은 그대로이고, 아래 4곳만 다르다.

## 1. `index.html` `<head>` — 마이작 SDK 제거 + 원스토어 브리지 추가

- `<script src="https://games.myzakusercontent.com/_myzak/sdk-v1.js">` 삭제 (마이작 CDN 의존 제거)
- `<script>`(클래식) `window.ASHBELL_HOST` 부트스트랩: 게임 초기화를 여는 `gate` Promise, `setLoading(p)` · `start()` · 상태(`pending` / `onestore` / `web`) 관리. SDK가 응답하지 않아도 2.5초 뒤 게임은 그대로 시작한다.
- `<script type="module">` 원스토어 SDK 로드: `import("https://h5sdk.onestore.net/lib/v1.2.0/onestore-h5-sdk.min.js")`
  1. `createSDK()`
  2. `sdk.on("pause" | "resume" | "exit")`, `sdk.onBackPressed(...)` — `initializeAsync()` 전에 등록
  3. `sdk.initializeAsync()` → `{err}`(일반 브라우저의 `Platform Not Supported` 포함)이면 `web` 모드로 폴백, 성공이면 `safeArea`를 `--sat`/`--sab`에 반영하고 `onestore` 모드로 전환
  4. 게임 로딩 중 `sdk.setLoadingProgress(p)` (0~100)
  5. 첫 화면 준비 완료 시 `sdk.startGameAsync()`

## 2. 게임 스크립트(같은 `index.html` 안) — 라이프사이클 연결

- 초기화 시작: `Promise.all([fonts.ready, ASHBELL_HOST.gate]).then(init, init)` — SDK 핸드셰이크 뒤 `init()` 시작
- `init()`의 `step(p)` → `ASHBELL_HOST.setLoading(p)` (35 → 70 → 100)
- `showLogin()` 첫 줄 → `ASHBELL_HOST.start()` → `sdk.startGameAsync()`
- `init()` 끝에서 호스트 훅 등록
  - `pause`: 전투 기록 플러시·저장 → `SND.pause()` → `pauseGame()` (타이머·루프 정지)
  - `resume`: `resumeGame()` → `SND.resume()` (`ringerSilent`는 `ASHBELL_HOST.info`에 기록만 하고 저장된 사운드 설정은 건드리지 않음)
  - `exit`: 동기 저장 `btFlushNow()` · `btWrite('me')` · `saveRun()` · `saveMeta()` → `SND.pause()` (0.5초 안에 끝나는 작업만)
  - `onBackPressed`: 게임의 `backPress()` 결과를 그대로 반환 (창이 열려 있으면 닫고 `true`, 아니면 `false` → 원스토어 종료 확인 팝업)
- 마이작 진행 신호 `mz()`는 무동작 함수로 비활성화 (호출부는 그대로 둠)

## 3. `config.js`

- `googleClientId: ''` — 원스토어 웹뷰에서는 Google 로그인 팝업(GIS)을 쓸 수 없어 시작 화면은 「게스트로 시작하기」만 표시
- 나머지: `ads: 'none'`(광고 없음), `firebaseKey: ''`(서버 저장 없음), `privacyUrl`은 기존 공식 주소 유지
- `ASHBELL_CONFIG.iap === false`라 유료 해금 버튼(「₩1,100에 바로 해금」)은 원래부터 나타나지 않는다

## 4. 기타

- `.nojekyll` — GitHub Pages Jekyll 빌드 생략
- 게임 본편은 `TOP=30` (1~30층, `ASHBELL_DEMO` 데모 제한 없음)
