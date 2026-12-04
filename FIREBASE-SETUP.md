# Firebase setup (about 10 minutes, free tier)

1. https://console.firebase.google.com > Add project (name it e.g. vgas-potluck). Turn Google Analytics off.
2. Build > Firestore Database > Create database > production mode > pick a nearby region.
3. Firestore > Rules tab > paste the contents of `firestore.rules` > Publish.
4. Project settings (gear) > General > Your apps > Web (`</>`) > register app (no hosting).
   Copy the `firebaseConfig` object it shows.
5. In `index.html`, replace `const FIREBASE_CONFIG = null;` with `const FIREBASE_CONFIG = { ...the object... };`
6. Commit and push. The page updates live for everyone.

The web config is not a secret; the rules are what protect the data.
To remove a bad entry: Firestore > potluck > delete the document.
