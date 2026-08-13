const fs = require('fs');
let code = fs.readFileSync('src/utils/apiClient.ts', 'utf8');

// Replace the lists.push for gemini, openrouter, deepinfra
code = code.replace(/if \(isOpenRouterEnabled && validOpenRouter.length > 0\) \{[\s\S]*?lists.push\(\{ provider: "openRouter", keys: validOpenRouter \}\);[\s\S]*?\}/g, '');
code = code.replace(/if \(isGeminiEnabled && validGemini.length > 0\) \{[\s\S]*?lists.push\(\{ provider: "gemini", keys: validGemini \}\);[\s\S]*?\}/g, '');
code = code.replace(/if \(isDeepInfraEnabled && validDeepInfra.length > 0\) \{[\s\S]*?lists.push\(\{ provider: "deepInfra", keys: validDeepInfra \}\);[\s\S]*?\}/g, '');

// Ensure groq (which is Cerebras) is added, rename it to cerebras if needed, or just leave as is since fetchCerebrasDirect checks for both
fs.writeFileSync('src/utils/apiClient.ts', code);
