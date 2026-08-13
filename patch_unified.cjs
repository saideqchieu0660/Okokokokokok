const fs = require('fs');
let code = fs.readFileSync('src/services/next_gen/hybridRotationEngine.ts', 'utf8');

// Force hybrid rotation engine to only return cerebras
code = code.replace(
  /export class HybridRotationEngine \{[\s\S]*?constructor\(\) \{/,
  `export class HybridRotationEngine {
  public enableCerebras = true;
  public enableGemini = false; // FORCE DISABLED
  private currentCerebrasIndex = 0;
  private currentGeminiIndex = 0;

  constructor() {`
);

fs.writeFileSync('src/services/next_gen/hybridRotationEngine.ts', code);
