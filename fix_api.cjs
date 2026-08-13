const fs = require('fs');
let code = fs.readFileSync('src/utils/apiClient.ts', 'utf8');

code = code.replace(`        if (currentProxy) {
          currentProxy.active = false; // Mark dead proxy
        }  }
        }`, `        if (currentProxy) {
          currentProxy.active = false; // Mark dead proxy
        }`);

fs.writeFileSync('src/utils/apiClient.ts', code);
