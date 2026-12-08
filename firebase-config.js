// Rising Star Talk 설정 파일
// Firebase 콘솔 › 프로젝트 설정 › 내 앱 › 웹 앱의 firebaseConfig 값을 아래 firebase: 자리에 붙여 넣으세요.
// 값이 비어 있으면(null) 학생 화면은 각자 기기에만 저장하며 그대로 작동해요.
window.RST_CONFIG = {
  firebase: {
    apiKey: "AIzaSyCp1k3yOBdEhm5U9p27tRUg_mUOwpUQrFk",
    authDomain: "rising-star-talk.firebaseapp.com",
    databaseURL: "https://rising-star-talk-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "rising-star-talk",
    storageBucket: "rising-star-talk.firebasestorage.app",
    messagingSenderId: "795961230730",
    appId: "1:795961230730:web:0c4f87f3212fa8967a7473"
  },
  // 예시)
  // firebase: {
  //   apiKey: "AIza...",
  //   authDomain: "rising-star-talk.firebaseapp.com",
  //   projectId: "rising-star-talk",
  //   storageBucket: "rising-star-talk.appspot.com",
  //   messagingSenderId: "1234567890",
  //   appId: "1:1234567890:web:abcdef"
  // },

  // 학생 기록이 저장되는 Firestore 컬렉션 이름이에요.
  // 바꾸면 firestore.rules 안의 match /rst2026/ 부분도 똑같이 바꿔야 해요.
  collection: "rst2026"
};
