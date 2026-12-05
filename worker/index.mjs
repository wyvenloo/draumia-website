import { createContactHandler } from "./contact-handler.mjs";
import { sendResendEmail } from "./resend.mjs";
import { verifyTurnstileResponse } from "./turnstile.mjs";

const handleContact = createContactHandler({
  verifyTurnstile: verifyTurnstileResponse,
  sendEmail: sendResendEmail,
});

const worker = {
  async fetch(request, env) {
    // Temporary site shutdown. Set SITE_BLOCKED to "false" to restore access.
    if (env.SITE_BLOCKED === "true") {
      return new Response("Forbidden", {
        status: 403,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
          "X-Robots-Tag": "noindex, nofollow",
        },
      });
    }
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") return handleContact(request, env);
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response("Not found", { status: 404 });
  },
};

export default worker;
