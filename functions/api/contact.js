/**
 * Cloudflare Pages Function — POST /api/contact
 *
 * This is the site's "backend." Cloudflare automatically deploys any file
 * inside the /functions directory as a serverless function — no server to run.
 *
 * What it does with a submission, in order of preference:
 *   1. If a RESEND_API_KEY environment variable is set (resend.com, free tier),
 *      it emails the message to CONTACT_TO_EMAIL.
 *   2. If a KV namespace is bound as MESSAGES, it stores the message there
 *      (view them in the Cloudflare dashboard under Workers & Pages → KV).
 *   3. If neither is configured, it still accepts the message and logs it
 *      (visible in the Pages deployment's real-time logs) so the form works
 *      out of the box.
 *
 * Setup instructions are in README.md.
 */

export async function onRequestPost(context) {
  const { request, env } = context;

  // ---- parse + validate ----
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  const name = String(body.name || "").trim().slice(0, 200);
  const email = String(body.email || "").trim().slice(0, 200);
  const message = String(body.message || "").trim().slice(0, 5000);

  if (!name || !email || !message) {
    return json({ error: "Name, email, and message are all required." }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "That email address doesn't look valid." }, 400);
  }

  const record = {
    name,
    email,
    message,
    receivedAt: new Date().toISOString(),
    ip: request.headers.get("CF-Connecting-IP") || "unknown",
  };

  let delivered = false;

  // ---- option 1: email via Resend ----
  if (env.RESEND_API_KEY && env.CONTACT_TO_EMAIL) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: env.CONTACT_FROM_EMAIL || "onboarding@resend.dev",
          to: [env.CONTACT_TO_EMAIL],
          reply_to: email,
          subject: `Portfolio contact from ${name}`,
          text: `From: ${name} <${email}>\nAt: ${record.receivedAt}\n\n${message}`,
        }),
      });
      delivered = res.ok;
      if (!res.ok) console.log("Resend error:", await res.text());
    } catch (err) {
      console.log("Resend request failed:", err);
    }
  }

  // ---- option 2: store in KV ----
  if (env.MESSAGES) {
    try {
      const key = `msg:${Date.now()}:${crypto.randomUUID()}`;
      await env.MESSAGES.put(key, JSON.stringify(record));
      delivered = true;
    } catch (err) {
      console.log("KV write failed:", err);
    }
  }

  // ---- option 3: at minimum, log it ----
  if (!delivered) {
    console.log("Contact form submission (no email/KV configured):", JSON.stringify(record));
  }

  return json({ ok: true });
}

// Reject other methods cleanly
export async function onRequest(context) {
  if (context.request.method === "POST") return onRequestPost(context);
  return json({ error: "Method not allowed." }, 405);
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
