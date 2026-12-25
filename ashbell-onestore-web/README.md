# 애쉬벨: The Endless Roll — 원스토어 웹 빌드 (본편 1~30층)

원스토어 H5 Game SDK v1.2.0에 연동한 《애쉬벨: The Endless Roll》 본편(1~30층) 무료 웹 빌드입니다.

- 실행: `index.html` (정적 파일만으로 동작, 서버·빌드 불필요)
- SDK: `https://h5sdk.onestore.net/lib/v1.2.0/onestore-h5-sdk.min.js` — 문서 최상위 `<script type="module">`에서 게임 코드보다 먼저 로드
- 라이프사이클: `createSDK()` → `initializeAsync()` → `setLoadingProgress()` → `startGameAsync()`, `pause` / `resume` / `exit` / `onBackPressed`
- 무료 본편 · 광고 없음 · 인앱 결제 없음 · 게스트 플레이
- 바꾼 곳은 [ONESTORE-SDK.md](./ONESTORE-SDK.md) 참고

© Studio Ashbell
