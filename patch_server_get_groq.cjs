const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

code = code.replace(
  /if \(groqKeyStates\.length === 0\) \{\n\s*throw new Error\("No Cerebras API keys configured\."\);\n\s*\}/,
  'if (groqKeyStates.length === 0) {\n      throw new Error("LỖI API KEY: Không tìm thấy CEREBRAS_API_KEY trong cấu hình. Vui lòng vào Cài đặt > Secrets để thêm key.");\n    }'
);

fs.writeFileSync('server.ts', code);
