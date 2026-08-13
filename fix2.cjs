const fs = require('fs');
let code = fs.readFileSync('src/utils/apiClient.ts', 'utf8');

code = code.replace(/currentProxy\.active = false; \/\/ Mark dead proxy\n\s*\}  \}\n\s*\}/, `currentProxy.active = false; // Mark dead proxy\n        }`);

fs.writeFileSync('src/utils/apiClient.ts', code);
console.log("Fixed!");
