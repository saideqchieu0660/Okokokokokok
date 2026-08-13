const fs = require('fs');
let code = fs.readFileSync('src/utils/apiClient.ts', 'utf8');

const badChunk = `          );
        // Inject User Custom Auth Headers if available
  const mergedOptions = { ...(options || {}) };
  try {
    const headers = { ...(mergedOptions.headers || {}) } as Record<string, string>;
    if (typeof localStorage !== "undefined") {
      const byokKey = localStorage.getItem("henosis_cerebras_key");
      if (byokKey && !headers["x-cerebras-key"]) {
        headers["x-cerebras-key"] = byokKey;
      }
    }
    mergedOptions.headers = headers;

    const { store } = await import("../lib/store");
    const currentUser = store.getCurrentUser();
    if (currentUser) {
      if (!headers["x-user-id"]) {
        headers["x-user-id"] = currentUser.id || "";
      }
      if (!headers["x-user-role"]) {
        headers["x-user-role"] = currentUser.role || "";
      }
      if (!headers["x-user-is-pro"]) {
        headers["x-user-is-pro"] = currentUser.isPro ? "true" : "false";
      }

      // Auto-inject Firebase Auth token if available
      try {
        const { getAuth } = await import("firebase/auth");
        const auth = getAuth();
        if (auth.currentUser) {
          const idToken = await auth.currentUser.getIdToken();
          if (idToken && !headers["Authorization"]) {
            headers["Authorization"] = \`Bearer \${idToken}\`;
          }
        }
      } catch (authErr) {
        // Ignored fallback
      }
    }
  } catch (err) {
    console.warn("Failed to inject user headers in safeRequest:", err);
  }oxy
        }`;

const goodChunk = `          );
          await new Promise((r) => setTimeout(r, backoffDelay));
          continue;
        } else {
          handleFailure();
          return response;
        }
      }
    } catch (error: any) {
      clearTimeout(timeoutId);
      console.error(
        \`[apiClient Log] Phát hiện lỗi kết nối / timeout đột biến tại lần thử \${attempt}:\`,
        error,
      );

      const isTimeoutOrNetwork =
        error.name === "AbortError" ||
        error.message?.toLowerCase().includes("timeout") ||
        error.message?.toLowerCase().includes("fetch");

      if (isTimeoutOrNetwork && attempt < maxAttempts) {
        if (providerType === "primary" && currentOptions.body) {
          try {
            const bodyParsed = JSON.parse(currentOptions.body as string);
            bodyParsed.provider = "backup";
            currentOptions.body = JSON.stringify(bodyParsed);
            providerType = "backup";
            console.warn(
              \`[apiClient Log] Chuyển đổi sang Provider Dự Phòng lớp dưới (backup) do phản hồi kết nối không hoàn thành.\`,
            );
          } catch (e) {}
        }

        if (currentProxy) {
          currentProxy.active = false; // Mark dead proxy
        }`;

if (code.includes(badChunk)) {
  code = code.replace(badChunk, goodChunk);
  fs.writeFileSync('src/utils/apiClient.ts', code);
  console.log("Successfully reverted bad chunk!");
} else {
  console.log("Could not find bad chunk!");
}
