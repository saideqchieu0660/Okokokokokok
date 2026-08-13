const fs = require('fs');
const file = 'src/lib/firebase.ts';
let code = fs.readFileSync(file, 'utf8');

// Add disableNetwork logic for dummy config
if (!code.includes('disableNetwork(db)')) {
  code = code.replace(
    /export \{ db, auth, storage \};/,
    `import { disableNetwork } from "firebase/firestore";
const isDummyConfig = !import.meta.env.VITE_FIREBASE_API_KEY || import.meta.env.VITE_FIREBASE_API_KEY === "DUMMY_KEY_FOR_INIT";
if (isDummyConfig) {
  console.warn("[Sandbox] Firebase credentials not found. Disabling Firestore network to prevent retries.");
  disableNetwork(db).catch(console.error);
}
export { db, auth, storage, isDummyConfig };`
  );
  fs.writeFileSync(file, code);
}
