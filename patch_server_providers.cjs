const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

code = code.replace(
  /if \(groqKeyStates\.length > 0 \|\| process\.env\.VITE_CEREBRAS_KEY \|\| process\.env\.CEREBRAS_API_KEY\) activeProviders\.push\("groq"\);/,
  'activeProviders.push("groq"); // 🚀 VIBE SANDBOX: ALWAYS USE CEREBRAS'
);

fs.writeFileSync('server.ts', code);
