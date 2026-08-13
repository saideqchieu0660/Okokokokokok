const fs = require('fs');
let code = fs.readFileSync('src/utils/apiClient.ts', 'utf8');

const oldCode = `        if (currentProxy) {
          currentProxy.active = false; // Mark dead proxy
        }
  }
        }`;
const newCode = `        if (currentProxy) {
          currentProxy.active = false; // Mark dead proxy
        }`;

code = code.replace(oldCode, newCode);
fs.writeFileSync('src/utils/apiClient.ts', code);
console.log("Fixed syntax");
