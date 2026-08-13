const fs = require('fs');
let code = fs.readFileSync('src/services/next_gen/hybridRotationEngine.ts', 'utf8');

code = code.replace(
  /public enableGemini: boolean = true;/g,
  'public enableGemini: boolean = false;'
);

fs.writeFileSync('src/services/next_gen/hybridRotationEngine.ts', code);
