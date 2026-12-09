/**
 * tbalci.dev, Cloudflare Worker
 * /api/contact: iletişim formunu alır, kontrol eder ve Resend ile mail atar.
 * Diğer her şey (HTML, CSS, JS, görseller) statik dosya olarak sunulur.
 *
 * Worker → Settings → Variables and Secrets:
 *   RESEND_API_KEY    Resend API anahtarı (Secret)
 *   MAIL_TO           mesajların gideceği adres (Variable)
 *   MAIL_FROM         "tbalci.dev <form@tbalci.dev>" (Variable)
 *   TURNSTILE_SECRET  isteğe bağlı (Secret)
 *   ALLOWED_ORIGINS   isteğe bağlı, varsayılan "https://tbalci.dev,https://www.tbalci.dev"
 * Bu dosya .assetsignore sayesinde siteye yüklenmez, tarayıcıdan okunamaz.
 */

// Which settings exist (true or false only, never the values)
function setup(env) {
  return { RESEND_API_KEY: !!env.RESEND_API_KEY, MAIL_TO: !!env.MAIL_TO, MAIL_FROM: !!env.MAIL_FROM };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") return json({ ok: false, error: "method_not_allowed", setup: setup(env) }, 405);
      return handleContact({ request, env });
    }
    return env.ASSETS.fetch(request);
  },
};

const TOPICS = {
  web: "Web sitesi",
  fullstack: "Full-stack proje",
  fivem: "FiveM script",
  mobile: "Mobil uygulama ya da oyun",
  collab: "İş birliği",
  other: "Diğer",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

// One line, no control characters (used in the subject)
const oneLine = (s) => String(s).replace(/[\r\n\t\u0000-\u001f\u007f]+/g, " ").trim();
const clean = (s) => String(s ?? "").replace(/\u0000/g, "").trim();

async function handleContact({ request, env }) {
  // 1. Only accept requests from our own site
  const allowed = (env.ALLOWED_ORIGINS || "https://tbalci.dev,https://www.tbalci.dev")
    .split(",").map((s) => s.trim()).filter(Boolean);
  const origin = request.headers.get("Origin") || "";
  if (!allowed.includes(origin)) return json({ ok: false, error: "forbidden" }, 403);

  // 2. Parse a small JSON body
  const type = request.headers.get("Content-Type") || "";
  if (!type.includes("application/json")) return json({ ok: false, error: "bad_request" }, 415);
  const raw = await request.text();
  if (raw.length > 10000) return json({ ok: false, error: "too_large" }, 413);
  let data;
  try { data = JSON.parse(raw); } catch { return json({ ok: false, error: "bad_request" }, 400); }

  // 3. Honeypot: bots fill hidden fields. Pretend success, send nothing.
  if (clean(data.website)) return json({ ok: true });

  // 4. Validate every field on the server too (the browser can be bypassed)
  const name = oneLine(clean(data.name));
  const email = clean(data.email);
  const topic = clean(data.topic);
  const message = clean(data.message);
  if (name.length < 2 || name.length > 80) return json({ ok: false, error: "invalid" }, 400);
  if (!EMAIL_RE.test(email) || email.length > 120) return json({ ok: false, error: "invalid" }, 400);
  if (!Object.prototype.hasOwnProperty.call(TOPICS, topic)) return json({ ok: false, error: "invalid" }, 400);
  if (message.length < 10 || message.length > 4000) return json({ ok: false, error: "invalid" }, 400);

  // 5. Turnstile captcha (when a secret is configured)
  if (env.TURNSTILE_SECRET) {
    const form = new FormData();
    form.append("secret", env.TURNSTILE_SECRET);
    form.append("response", clean(data.token));
    const ip = request.headers.get("CF-Connecting-IP");
    if (ip) form.append("remoteip", ip);
    let outcome = { success: false };
    try {
      const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
      outcome = await r.json();
    } catch { /* treated as failed */ }
    if (!outcome.success) return json({ ok: false, error: "captcha" }, 400);
  }

  // 6. Send with Resend

  const text = [
    `Ad: ${name}`,
    `E-posta: ${email}`,
    `Konu: ${TOPICS[topic]}`,
    "",
    message,
    "",
    "—",
    "tbalci.dev iletişim formundan gönderildi.",
  ].join("\n");

  const cfg = setup(env);
  const missing = Object.keys(cfg).filter((k) => !cfg[k]);
  if (missing.length) return json({ ok: false, error: "config_missing", detail: missing.join(", ") }, 500);

  let sent = false, code = 0;
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: env.MAIL_FROM,
        to: [env.MAIL_TO],
        reply_to: email,
        subject: oneLine(`[tbalci.dev] ${TOPICS[topic]}: ${name}`).slice(0, 140),
        text,
      }),
    });
    sent = r.ok; code = r.status;
  } catch { sent = false; }

  // Never pass provider errors back to the browser
  // Only the status number goes back, never Resend's message
  return sent ? json({ ok: true }) : json({ ok: false, error: "send_failed", detail: "resend " + (code || "network") }, 502);
}