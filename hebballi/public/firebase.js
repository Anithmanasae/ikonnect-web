// Connects the website's forms to Firestore (project hebballi-estate).
// This web config is public by design; access is controlled by firestore.rules.
(function () {
  if (!window.firebase) return;
  const app = firebase.apps.length ? firebase.app() : firebase.initializeApp({
    apiKey: 'AIzaSyBWRxj7u2xjCQTwlN2WMM8Jo5No7xT7oQQ',
    authDomain: 'hebballi-estate.firebaseapp.com',
    projectId: 'hebballi-estate',
    storageBucket: 'hebballi-estate.firebasestorage.app',
    messagingSenderId: '10652617669',
    appId: '1:10652617669:web:8a02d70a89f0a4422419ac'
  });
  const db = app.firestore();
  window.hebballiSave = function (collection, data) {
    const doc = Object.assign({}, data, { createdAt: firebase.firestore.FieldValue.serverTimestamp() });
    if (collection === 'tourRequests' || collection === 'orders') doc.status = 'new';
    return db.collection(collection).add(doc);
  };
})();
