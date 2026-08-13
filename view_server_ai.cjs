const fs = require('fs');
const lines = fs.readFileSync('server.ts', 'utf8').split('\n');
const start = lines.findIndex(l => l.includes('generateContentServerSide('));
console.log(lines.slice(start, start + 100).join('\n'));
