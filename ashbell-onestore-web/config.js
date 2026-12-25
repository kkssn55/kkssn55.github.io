/* 애쉬벨 웹(포털) 설정 — 게임을 다시 만들지 않고 이 파일만 고쳐 다시 올리면 돼요.
   따옴표 안을 채우거나 비우세요. 비운 칸의 기능은 꺼지고, 게임은 게스트로 그대로 돌아가요.
   자세한 설정 순서: 저장소 game/README.md 「웹 포털 (마이작) zip」 */
window.ASHBELL_WEB = {
  // ── 서버 저장 · 계정 연동 (앱과 같은 Firebase 프로젝트) ──
  // firebaseKey: Firebase 콘솔 → 프로젝트 설정 → 일반 → 내 앱 → 웹 앱(</>)의 apiKey. 비우면 로그인해도 기록이 이 브라우저에만 남아요
  firebaseProject: 'ashbell-endlessroll',
  firebaseKey: '',

  // ── Google 로그인 ── 앱(안드로이드)과 같은 「웹 클라이언트」 ID. Google Cloud 콘솔에서 이 클라이언트의
  //    「승인된 JavaScript 원본」에 게임 주소(https://도메인)를 넣어야 버튼이 열려요
  // 원스토어 빌드(2026-12-25): 웹뷰에서는 Google 로그인 팝업(GIS)을 쓸 수 없어 비워 둔다 → 시작 화면은 「게스트로 시작하기」만 보인다
  googleClientId: '',

  // ── Apple 로그인 ── Apple Developer 의 서비스 ID (예: com.studioashbell.endlessroll.web). 비우면 Apple 버튼이 숨어요
  //    appleRedirect: 서비스 ID 에 적은 「Return URL」. 비우면 지금 게임 페이지 주소를 써요
  appleServiceId: '',
  appleRedirect: '',

  // ── 광고 (보상형) ──
  //   'none'    광고 단추를 숨겨요 (지금)
  //   'adsense' 구글 H5 게임 광고. 애드센스 승인 + H5 게임 광고 신청이 끝난 뒤에 켜요. adClient 는 AdMob 과 같은 게시자 번호예요
  //   'custom'  포털이 주는 광고 SDK. 아래 reward(done) 에서 광고를 띄우고, 끝까지 봤으면 done(true) · 아니면 done(false)
  ads: 'none',
  adClient: 'ca-pub-7802390581703926',
  adHost: '',      // 포털이 애드센스 호스트로 수익을 나누면 ca-host-pub-… 를 받아 넣어요
  adTest: false,   // true 면 시험 광고
  // reward: function (done) { 포털SDK.showRewarded().then(function (r) { done(r.completed); }, function () { done(false); }); },

  // 개인정보 처리방침 주소 (설정 맨 아래 링크)
  privacyUrl: 'https://studioashbell.com/ashbell/privacy/'
};
