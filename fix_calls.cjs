const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

code = code.replace(/executeGenerateContentRoundRobin\(([^,]+), }\);/g, "executeGenerateContentRoundRobin($1, { byokKey: req?.headers?.[\"x-cerebras-key\"] });");
code = code.replace(/executeGenerateContentRoundRobin\(([^,]+), { /g, "executeGenerateContentRoundRobin($1, { byokKey: req?.headers?.[\"x-cerebras-key\"], ");
code = code.replace(/executeGenerateContentRoundRobin\(([^,]+), {([^}]+)}/g, (match, p1, p2) => {
  if (p2.includes('byokKey')) return match;
  return `executeGenerateContentRoundRobin(${p1}, { byokKey: req?.headers?.["x-cerebras-key"], ${p2} }`;
});

fs.writeFileSync('server.ts', code);
console.log("Fixed calls");
