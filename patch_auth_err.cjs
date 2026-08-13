const fs = require('fs');
let file = 'src/App.tsx';
let code = fs.readFileSync(file, 'utf8');

// Patch App.tsx
code = code.replace(
  /e\?.code === "auth\/api-key-not-valid"/g,
  `e?.code === "auth/api-key-not-valid" || e?.code === "auth/network-request-failed"`
);
fs.writeFileSync(file, code);

// Patch AuthScreen.tsx
file = 'src/components/AuthScreen.tsx';
code = fs.readFileSync(file, 'utf8');

code = code.replace(
  /const userCredential = await signInAnonymously\(auth\);/g,
  `if (import.meta.env.VITE_FIREBASE_API_KEY === undefined || import.meta.env.VITE_FIREBASE_API_KEY === "DUMMY_KEY_FOR_INIT") {
        throw new Error("auth/network-request-failed");
      }
      const userCredential = await signInAnonymously(auth);`
);
fs.writeFileSync(file, code);

