const MAX_BODY_BYTES = 32_000;
const MAX_ATTACHMENT_BYTES = 3 * 1024 * 1024;
const MAX_MULTIPART_BYTES = MAX_ATTACHMENT_BYTES + 64_000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const attachmentMimeTypes = new Map([
  ["pdf", "application/pdf"],
  ["jpg", "image/jpeg"],
  ["jpeg", "image/jpeg"],
  ["png", "image/png"],
]);
const serviceValues = new Set([
  "whole-home-interior",
  "custom-cabinetry",
  "furniture",
  "renovation-coordination",
  "other",
]);
const serviceLabels = new Map([
  ["whole-home-interior", "Turnkey Whole-Home Interior"],
  ["custom-cabinetry", "Custom Cabinetry"],
  ["furniture", "Furniture & Furnishing"],
  ["renovation-coordination", "Fit-Out & Project Coordination"],
  ["other", "Other"],
]);

const json = (body, status = 200, headers = {}) => new Response(JSON.stringify(body), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", ...headers },
});

const textValue = (value, maxLength) => typeof value === "string" ? value.trim().slice(0, maxLength + 1) : "";
const validEmail = (value) => value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && !/[\r\n]/.test(value);
const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
}[character]));

const normalizePayload = (input) => ({
  name: textValue(input?.name, 120),
  email: textValue(input?.email, 254),
  phone: textValue(input?.phone, 80),
  company: textValue(input?.company, 120),
  location: textValue(input?.location, 160),
  service: textValue(input?.service, 80),
  message: textValue(input?.message, 5000),
  turnstileToken: textValue(input?.turnstileToken, 2048),
  website: textValue(input?.website, 200),
});

const validatePayload = (payload) => {
  if (payload.website) return "invalid_request";
  if (!payload.name || payload.name.length > 120) return "invalid_name";
  if (!validEmail(payload.email)) return "invalid_email";
  if (!payload.location || payload.location.length > 160) return "invalid_location";
  if (!payload.message || payload.message.length > 5000) return "invalid_message";
  if (!serviceValues.has(payload.service)) return "invalid_service";
  if (!payload.turnstileToken) return "missing_turnstile";
  return null;
};

const normalizeAttachment = (value) => {
  if (value == null || value === "") return null;
  if (!(value instanceof File)) return "invalid_attachment";
  if (!value.name && value.size === 0) return null;
  const extension = value.name.split(".").pop()?.toLowerCase();
  if (!value.name || value.size === 0 || value.size > MAX_ATTACHMENT_BYTES || attachmentMimeTypes.get(extension) !== value.type) {
    return "invalid_attachment";
  }
  return value;
};

const safeFilename = (filename) => filename.replace(/[^A-Za-z0-9._-]/g, "_").slice(0, 120) || "attachment";
const base64 = (buffer) => {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
};

const composeEmail = async (payload, from, to, attachment = null) => {
  const rows = [
    ["Name", payload.name],
    ["Email", payload.email],
    ["Phone / WhatsApp", payload.phone || "—"],
    ["Company", payload.company || "—"],
    ["Project location", payload.location || "—"],
    ["Service", serviceLabels.get(payload.service) || payload.service || "—"],
    ["Project details", payload.message],
  ];
  const plainText = rows.map(([label, value]) => `${label}:\n${value}`).join("\n\n");
  const html = rows.map(([label, value]) => `<p><strong>${label}</strong><br>${escapeHtml(value).replace(/\n/g, "<br>")}</p>`).join("");
  return {
    from,
    to,
    replyTo: payload.email,
    subject: "New DRAUMIA project enquiry",
    text: plainText,
    html: `<html><body><h1>New DRAUMIA project enquiry</h1>${html}</body></html>`,
    attachment: attachment ? {
      filename: safeFilename(attachment.name),
      content: base64(await attachment.arrayBuffer()),
    } : null,
  };
};

export function createContactHandler({ verifyTurnstile, sendEmail }) {
  const rateLimits = new Map();

  return async function handleContact(request, env) {
    if (request.method !== "POST") return json({ ok: false, error: "method_not_allowed" }, 405, { allow: "POST" });
    const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
    if (!contentType.startsWith("application/json") && !contentType.startsWith("multipart/form-data")) {
      return json({ ok: false, error: "unsupported_media_type" }, 400);
    }

    const declaredLength = Number(request.headers.get("content-length") ?? 0);
    const maximumLength = contentType.startsWith("multipart/form-data") ? MAX_MULTIPART_BYTES : MAX_BODY_BYTES;
    if (declaredLength > maximumLength) return json({ ok: false, error: "payload_too_large" }, 413);

    let input;
    let attachment = null;
    if (contentType.startsWith("multipart/form-data")) {
      try {
        const formData = await request.formData();
        input = Object.fromEntries([...formData.entries()].filter(([name]) => name !== "attachment"));
        attachment = normalizeAttachment(formData.get("attachment"));
      } catch {
        return json({ ok: false, error: "invalid_multipart" }, 400);
      }
      if (typeof attachment === "string") return json({ ok: false, error: attachment }, 400);
    } else {
      const rawBody = await request.text();
      if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) return json({ ok: false, error: "payload_too_large" }, 413);
      try {
        input = JSON.parse(rawBody);
      } catch {
        return json({ ok: false, error: "invalid_json" }, 400);
      }
    }

    const payload = normalizePayload(input);
    const validationError = validatePayload(payload);
    if (validationError) return json({ ok: false, error: validationError }, 400);

    const ip = request.headers.get("CF-Connecting-IP") ?? "local";
    const now = Date.now();
    const recent = (rateLimits.get(ip) ?? []).filter((time) => now - time < RATE_LIMIT_WINDOW_MS);
    if (recent.length >= RATE_LIMIT_MAX) return json({ ok: false, error: "rate_limited" }, 429);

    const turnstileValid = await verifyTurnstile(payload.turnstileToken, ip, env);
    if (!turnstileValid) return json({ ok: false, error: "turnstile_failed" }, 403);
    recent.push(now);
    rateLimits.set(ip, recent);

    const simulated = env.CONTACT_SIMULATION_MODE === "true";
    if (!simulated) {
      try {
        if (!env.CONTACT_FROM || !env.CONTACT_RECIPIENT) throw new Error("Missing email configuration");
        await sendEmail(await composeEmail(payload, env.CONTACT_FROM, env.CONTACT_RECIPIENT, attachment), env);
      } catch (error) {
        console.error("Contact email delivery failed", {
          message: error instanceof Error ? error.message : "Unknown error",
        });
        return json({ ok: false, error: "delivery_failed" }, 500);
      }
    }

    return json({ ok: true, simulated });
  };
}
