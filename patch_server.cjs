const fs = require('fs');
const file = 'server.ts';
let code = fs.readFileSync(file, 'utf8');

// We will hijack getGeminiClient to map to Cerebras.
code = code.replace(
  /function getGeminiClient\(\): \{ ai: any, state: KeyState \} \{[\s\S]*?return \{ ai, state \};\n\}/,
  `function getGeminiClient(): { ai: any, state: KeyState } {
  // 🚀 VIBE SANDBOX: FORCED CEREBRAS OVERRIDE
  const { key, state } = getGroqKey();
  
  const ai = {
    models: {
      generateContent: async (params: any) => {
        let promptStr = "";
        
        // Flatten the Gemini prompt structure to a single string for Cerebras Text API
        if (typeof params.contents === "string") {
          promptStr = params.contents;
        } else if (Array.isArray(params.contents)) {
          promptStr = params.contents.map((p: any) => p.text || JSON.stringify(p)).join("\\n");
        } else if (params.contents && params.contents.parts) {
          promptStr = params.contents.parts.map((p: any) => p.text || JSON.stringify(p)).join("\\n");
        }

        if (params.config?.systemInstruction) {
           promptStr = "System: " + params.config.systemInstruction + "\\n\\nUser: " + promptStr;
        }

        const messages = [{ role: "user", content: promptStr }];
        const modelName = "llama-3.3-70b"; // Cerebras text model
        
        const bodyObj: any = {
          model: modelName,
          messages,
          temperature: params.config?.temperature ?? 0.1,
          max_tokens: 4096,
        };
        
        if (params.config?.responseMimeType === "application/json") {
          bodyObj.response_format = { type: "json_object" };
        }
        
        console.log(\`[Cerebras Override] Forwarding request to Cerebras (Model: \${modelName})\`);

        const res = await fetch("https://api.cerebras.ai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: \`Bearer \${key}\`
          },
          body: JSON.stringify(bodyObj)
        });

        if (!res.ok) {
           const errText = await res.text();
           throw new Error(\`Cerebras Override Error: \${res.status} \${errText}\`);
        }
        
        const data = await res.json();
        return {
           text: data.choices[0]?.message?.content || "",
           response: { text: () => data.choices[0]?.message?.content || "" }
        };
      }
    }
  };
  return { ai, state };
}`
);

fs.writeFileSync(file, code);
