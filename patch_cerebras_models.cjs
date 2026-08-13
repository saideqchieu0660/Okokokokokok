const fs = require('fs');

let hybridCode = fs.readFileSync('src/services/next_gen/hybridRotationEngine.ts', 'utf8');
hybridCode = hybridCode.replace(/gpt-oss-120b/g, 'llama-3.3-70b');
fs.writeFileSync('src/services/next_gen/hybridRotationEngine.ts', hybridCode);

let cerebrasCode = fs.readFileSync('src/services/next_gen/cerebrasClient.ts', 'utf8');
cerebrasCode = cerebrasCode.replace(/gpt-oss-120b/g, 'llama-3.3-70b');
fs.writeFileSync('src/services/next_gen/cerebrasClient.ts', cerebrasCode);

