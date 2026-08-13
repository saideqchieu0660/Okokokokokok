sed -i '2193,2233c\
          );\
          await new Promise((r) => setTimeout(r, backoffDelay));\
          continue;\
        } else {\
          handleFailure();\
          return response;\
        }\
      }\
    } catch (error: any) {\
      clearTimeout(timeoutId);\
      console.error(\
        `[apiClient Log] Phát hiện lỗi kết nối / timeout đột biến tại lần thử ${attempt}:`,\
        error,\
      );\
\
      const isTimeoutOrNetwork =\
        error.name === "AbortError" ||\
        error.message?.toLowerCase().includes("timeout") ||\
        error.message?.toLowerCase().includes("fetch");\
\
      if (isTimeoutOrNetwork && attempt < maxAttempts) {\
        if (providerType === "primary" && currentOptions.body) {\
          try {\
            const bodyParsed = JSON.parse(currentOptions.body as string);\
            bodyParsed.provider = "backup";\
            currentOptions.body = JSON.stringify(bodyParsed);\
            providerType = "backup";\
            console.warn(\
              `[apiClient Log] Chuyển đổi sang Provider Dự Phòng lớp dưới (backup) do phản hồi kết nối không hoàn thành.`,\
            );\
          } catch (e) {}\
        }\
\
        if (currentProxy) {\
          currentProxy.active = false; // Mark dead proxy\
        }' src/utils/apiClient.ts
