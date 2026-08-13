const fs = require('fs');
let code = fs.readFileSync('src/utils/apiClient.ts', 'utf8');

const start = code.indexOf('const lists: {');
const end = code.indexOf('  if (lists.length === 0) return [];');

if (start !== -1 && end !== -1) {
  const replacement = `const lists: {
    provider: "openRouter" | "gemini" | "groq" | "deepInfra" | "cerebras";
    keys: string[];
  }[] = [];

  // Enforce Cerebras only
  if (validGroq.length > 0) {
    lists.push({ provider: "cerebras", keys: validGroq });
  }
`;
  code = code.substring(0, start) + replacement + code.substring(end);
  fs.writeFileSync('src/utils/apiClient.ts', code);
} else {
  console.log("Could not find bounds");
}
