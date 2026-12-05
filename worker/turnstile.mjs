export async function verifyTurnstileResponse(token, ip, env, fetchImplementation = fetch) {
  if (env.CONTACT_SIMULATION_MODE === "true") return Boolean(token);
  if (!env.TURNSTILE_SECRET_KEY || !env.TURNSTILE_ALLOWED_HOSTNAMES) return false;

  const form = new FormData();
  form.set("secret", env.TURNSTILE_SECRET_KEY);
  form.set("response", token);
  if (ip && ip !== "local") form.set("remoteip", ip);

  try {
    const response = await fetchImplementation("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
    });
    if (!response.ok) {
      console.error("Turnstile Siteverify returned a non-success status", { status: response.status });
      return false;
    }
    const result = await response.json();
    const allowedHostnames = env.TURNSTILE_ALLOWED_HOSTNAMES
      .split(",")
      .map((hostname) => hostname.trim().toLowerCase())
      .filter(Boolean);
    const valid = result.success === true
      && result.action === "contact"
      && allowedHostnames.includes(String(result.hostname ?? "").toLowerCase());
    if (!valid) {
      console.error("Turnstile verification failed", {
        success: result.success === true,
        action: result.action ?? null,
        hostname: result.hostname ?? null,
        errorCodes: result["error-codes"] ?? [],
      });
    }
    return valid;
  } catch {
    console.error("Turnstile Siteverify request failed");
    return false;
  }
}
