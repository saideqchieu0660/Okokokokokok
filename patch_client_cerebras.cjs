const fs = require('fs');
const file = 'src/utils/apiClient.ts';
let code = fs.readFileSync(file, 'utf8');

// Ensure only Cerebras keys are returned
code = code.replace(
  /const lists:\s*\{[\s\S]*?\} \= \[\];[\s\S]*?if \(lists\.length === 0\) return \[\];/g,
  `const lists: {
    provider: "openRouter" | "gemini" | "groq" | "deepInfra" | "cerebras";
    keys: string[];
  }[] = [];
  
  if (validGroq.length > 0) {
    lists.push({ provider: "cerebras", keys: validGroq });
  }
  if (validOpenRouter.length > 0) {
     // Optional: if openRouter was Cerebras? No, just clear it.
  }
  if (lists.length === 0) return [];`
);

fs.writeFileSync(file, code);
