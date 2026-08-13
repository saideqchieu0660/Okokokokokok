const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

const regex = /  let finalError: any = null;\s*const numKeys = Math\.max\(1, Math\.min\(groqKeyStates\.length, 5\)\);\s*for \(let kIdx = 0; kIdx < numKeys; kIdx\+\+\) {\s*let currentGroqState: KeyState \| null = null;\s*try {\s*const { key, state } = getGroqKey\(\);\s*currentGroqState = state;\s*const endpoint = "https:\/\/api\.cerebras\.ai\/v1\/chat\/completions";/;

const replacement = `  let finalError: any = null;
  const numKeys = Math.max(1, Math.min(groqKeyStates.length, 5));
  let attempts = config.byokKey ? 1 : numKeys;
  for (let kIdx = 0; kIdx < attempts; kIdx++) {
    let currentGroqState: KeyState | null = null;
    try {
      let key = config.byokKey;
      if (!key) {
        const groqData = getGroqKey();
        key = groqData.key;
        currentGroqState = groqData.state;
      }
      const endpoint = "https://api.cerebras.ai/v1/chat/completions";`;

if (regex.test(code)) {
  code = code.replace(regex, replacement);
  fs.writeFileSync('server.ts', code);
  console.log("Successfully patched using regex");
} else {
  console.log("Regex didn't match!");
}
