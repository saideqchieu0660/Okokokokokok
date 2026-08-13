const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

// Fix duplicates
code = code.replace(/{ byokKey: req\?.headers\?.\["x-cerebras-key"\], byokKey: req\?.headers\?.\["x-cerebras-key"\] }/g, "{ byokKey: req?.headers?.[\"x-cerebras-key\"] }");

// Fix lines ending in `{ byokKey: req?.headers?.["x-cerebras-key"], `
code = code.replace(/{ byokKey: req\?.headers\?.\["x-cerebras-key"\], \n/g, "{ byokKey: req?.headers?.[\"x-cerebras-key\"], \n");

fs.writeFileSync('server.ts', code);
