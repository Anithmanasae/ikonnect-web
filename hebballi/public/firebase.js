// Connects the website's forms to Firestore. Loaded after Firebase Hosting's
// own SDK files and /__/firebase/init.js, which set up the app config.
(function () {
  if (!window.firebase || !firebase.apps.length) return;
  const db = firebase.firestore();
  window.hebballiSave = function (collection, data) {
    const doc = Object.assign({}, data, { createdAt: firebase.firestore.FieldValue.serverTimestamp() });
    if (collection === 'tourRequests') doc.status = 'new';
    return db.collection(collection).add(doc);
  };
})();
