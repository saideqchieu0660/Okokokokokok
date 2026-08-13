const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

// The codebase uses the variable names "groqKeyStates", "GROQ_KEYS", and functions "getGroqKey", "addGroqRotationLog"
// but they are ACTUALLY storing and using Cerebras keys as seen in the API calls.
// The user request means they don't want the fallback systems for Gemini or OpenRouter or anything else.
// We already removed them from executeGenerateContentRoundRobin.
// I will also rename the error message to remove mentions of Groq or Gemini since they only want Cerebras.
code = code.replace(/Tất cả Cổng API đều đã tắt hoặc hết key.*/g, 'Tất cả Cổng API đều đã tắt hoặc hết key. Vui lòng bật ít nhất 1 nhà cung cấp.');
code = code.replace(/LỖI API KEY: Mã Gemini API Key của bạn đã bị từ chối truy cập.*/g, 'LỖI API KEY: Mã CEREBRAS API Key của bạn đã bị từ chối truy cập. Vui lòng cập nhật CEREBRAS_API_KEY.');

fs.writeFileSync('server.ts', code);
