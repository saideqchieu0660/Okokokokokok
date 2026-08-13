const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

// Fix the numKeys calculation so it evaluates at least once if there are no keys initially loaded (getGroqKey will load them)
code = code.replace(
  /const numKeys = Math\.min\(groqKeyStates\.length, 5\);/g,
  'const numKeys = Math.max(1, Math.min(groqKeyStates.length, 5));'
);

fs.writeFileSync('server.ts', code);
