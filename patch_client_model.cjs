const fs = require('fs');
let code = fs.readFileSync('src/utils/apiClient.ts', 'utf8');
code = code.replace(/model: "gpt-oss-120b"/g, 'model: "llama-3.3-70b"');
fs.writeFileSync('src/utils/apiClient.ts', code);
