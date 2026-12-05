const RESEND_EMAILS_URL = "https://api.resend.com/emails";

export async function sendResendEmail(message, env, fetchImplementation = fetch) {
  if (!env.RESEND_API_KEY) throw new Error("Missing RESEND_API_KEY");

  const response = await fetchImplementation(RESEND_EMAILS_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      "User-Agent": "draumia-website-contact",
    },
    body: JSON.stringify({
      from: `DRAUMIA Website <${message.from}>`,
      to: [message.to],
      reply_to: message.replyTo,
      subject: message.subject,
      text: message.text,
      html: message.html,
      ...(message.attachment ? { attachments: [message.attachment] } : {}),
    }),
  });

  if (!response.ok) throw new Error(`Resend delivery failed: ${response.status}`);
}
