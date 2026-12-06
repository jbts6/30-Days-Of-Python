/** 统一处理同源请求，不将会话令牌持久化。 */
let token = "";

export function setToken(value) { token = value; }

export async function request(path, method = "GET", body) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 18000);
  try {
    const headers = { "X-Camp-Token": token };
    if (body !== undefined) headers["Content-Type"] = "application/json";
    const response = await fetch(path, {
      method, headers, body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal, credentials: "same-origin", cache: "no-store",
    });
    const value = await response.json();
    if (!response.ok || !value.ok) {
      const error = new Error(value.error?.message || "操作没有完成，请重试。");
      error.status = response.status;
      error.save = value.error?.save;
      throw error;
    }
    return value.data;
  } catch (error) {
    if (error instanceof TypeError || error.name === "AbortError") {
      throw new Error("暂时连接不到营地服务。确认启动窗口仍在运行，再重试；当前文字会保留。");
    }
    throw error;
  } finally { clearTimeout(timer); }
}
