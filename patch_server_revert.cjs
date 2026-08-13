const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

code = code.replace(
  /\/\/ MUTE GEMINI TEMPORARILY:\n\s*\/\/ if \(geminiKeyStates\.length > 0 \|\| process\.env\.GEMINI_API_KEY\) activeProviders\.push\("gemini"\);\n\s*activeProviders\.push\("groq"\); \/\/ 🚀 VIBE SANDBOX: ALWAYS USE CEREBRAS/g,
  'if (geminiKeyStates.length > 0 || process.env.GEMINI_API_KEY) activeProviders.push("gemini");\n  if (groqKeyStates.length > 0 || process.env.VITE_CEREBRAS_KEY || process.env.CEREBRAS_API_KEY) activeProviders.push("groq");'
);

code = code.replace(
  /function getGeminiClient\(\): \{ ai: any, state: KeyState \} \{\s*\/\/ 🚀 VIBE SANDBOX: FORCED CEREBRAS OVERRIDE[\s\S]*?return \{ ai, state \};\n\}/,
  `function getGeminiClient(): { ai: any, state: KeyState } {
  if (geminiKeyStates.length === 0) {
    const envKeys = [
      process.env.GEMINI_API_KEY, process.env.VITE_GEMINI_API_KEY,
      process.env.GEMINI_API_KEY_1, process.env.GEMINI_API_KEY_2, process.env.GEMINI_API_KEY_3,
      process.env.GEMINI_API_KEY_4, process.env.GEMINI_API_KEY_5, process.env.GEMINI_API_KEY_6,
      process.env.GEMINI_API_KEY_7, process.env.GEMINI_API_KEY_8, process.env.GEMINI_API_KEY_9,
      process.env.GEMINI_API_KEY_10, process.env.GEMINI_API_KEY_11
    ].filter(k => k && k.trim() && k !== "undefined" && k !== "null").map(k => k!.trim());
    
    const uniqueKeys = [...new Set(envKeys)];
    if (uniqueKeys.length > 0) {
       GEMINI_KEYS.push(...uniqueKeys);
       geminiKeyStates.push(...uniqueKeys.map((key, i) => ({
         index: i + 1,
         key,
         maskedKey: \`***\${key.slice(-4)}\`,
         status: "active",
         usageCount: 0,
         errorCount: 0,
         lastUsed: null
       })));
    }
    if (geminiKeyStates.length === 0) {
      throw new Error("No Gemini API keys configured.");
    }
  }
  
  const now = Date.now();
  geminiKeyStates.forEach(s => {
    if (s.status === "HARD_LOCKED" || s.is_banned) return;
    if (s.status === "rate_limited" && s.lastUsed && (now - s.lastUsed.getTime() > 60000)) {
       s.status = "active";
    }
  });

  const activeKeys = geminiKeyStates.filter(s => s.status === "active");
  let selectedState = null;
  if (activeKeys.length > 0) {
    activeKeys.sort((a, b) => {
      if (!a.lastUsed) return -1;
      if (!b.lastUsed) return 1;
      return a.lastUsed.getTime() - b.lastUsed.getTime();
    });
    selectedState = activeKeys[0];
  }

  if (!selectedState) {
    const limitedKeys = geminiKeyStates.filter(s => s.status === "rate_limited" && !s.is_banned);
    if (limitedKeys.length > 0) {
      limitedKeys.sort((a, b) => {
        if (!a.lastUsed) return -1;
        if (!b.lastUsed) return 1;
        return a.lastUsed.getTime() - b.lastUsed.getTime();
      });
      selectedState = limitedKeys[0];
    } else {
      let nonBannedKeys = geminiKeyStates.filter(s => s.status !== "HARD_LOCKED" && !s.is_banned);
      if (nonBannedKeys.length === 0) {
        geminiKeyStates.forEach(s => { s.status = "active"; s.is_banned = false; });
        nonBannedKeys = geminiKeyStates;
      }
      selectedState = nonBannedKeys[0];
    }
  }
  
  selectedState.usageCount++;
  selectedState.lastUsed = new Date();
  
  const ai = new GoogleGenAI({ apiKey: selectedState.key });
  return { ai, state: selectedState };
}`
);

fs.writeFileSync('server.ts', code);
