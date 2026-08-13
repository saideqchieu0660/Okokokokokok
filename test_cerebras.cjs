const fs = require('fs');
const c = fs.readFileSync('src/services/next_gen/cerebrasClient.ts', 'utf8');
console.log(c);
