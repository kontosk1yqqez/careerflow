// Sending verification codes by email over HTTPS APIs
// (Render free instances block outbound SMTP ports, so HTTP APIs are used instead).
//
// EMAIL_PROVIDER=brevo   -> BREVO_API_KEY, EMAIL_FROM (a sender verified in Brevo, e.g. your Gmail)
// EMAIL_PROVIDER=resend  -> RESEND_API_KEY, EMAIL_FROM (e.g. "CareerFlow <noreply@yourdomain.com>")
// EMAIL_PROVIDER=console -> code is only printed to the server log (local development)

const PROVIDER = (process.env.EMAIL_PROVIDER || 'console').toLowerCase();
const FROM = process.env.EMAIL_FROM || 'CareerFlow <noreply@example.com>';
const FROM_NAME = process.env.EMAIL_FROM_NAME || 'CareerFlow';

function parseFrom(value) {
  const m = /^(.*)<(.+)>$/.exec(value);
  return m ? { name: m[1].trim() || FROM_NAME, email: m[2].trim() } : { name: FROM_NAME, email: value.trim() };
}

function template(name, code) {
  const subject = `Код підтвердження CareerFlow: ${code}`;
  const text = `Вітаємо, ${name}!\n\nВаш код підтвердження: ${code}\nКод дійсний 15 хвилин.\n\nЯкщо ви не реєструвалися в CareerFlow, просто проігноруйте цей лист.`;
  const html = `
  <div style="font-family:Arial,Helvetica,sans-serif;background:#f5f7fb;padding:32px 16px">
    <div style="max-width:460px;margin:0 auto;background:#ffffff;border:1px solid #e4e8ef;border-radius:14px;padding:28px">
      <div style="font-size:20px;font-weight:700;color:#111827;margin-bottom:18px">
        <span style="display:inline-block;width:26px;height:26px;border-radius:7px;background:#2563eb;vertical-align:middle;margin-right:8px"></span>CareerFlow
      </div>
      <p style="color:#111827;font-size:16px;margin:0 0 8px">Вітаємо, ${escapeHtml(name)}!</p>
      <p style="color:#6b7280;font-size:14px;margin:0 0 20px">Введіть цей код, щоб підтвердити електронну пошту:</p>
      <div style="font-size:32px;font-weight:700;letter-spacing:8px;color:#2563eb;background:#eff4ff;border-radius:10px;text-align:center;padding:16px 0">${code}</div>
      <p style="color:#6b7280;font-size:13px;margin:20px 0 0">Код дійсний 15 хвилин. Якщо ви не реєструвалися в CareerFlow, просто проігноруйте цей лист.</p>
    </div>
  </div>`;
  return { subject, text, html };
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

async function post(url, headers, body) {
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Email provider error ${res.status}: ${detail.slice(0, 300)}`);
  }
}

async function sendVerificationCode({ to, name, code }) {
  const { subject, text, html } = template(name, code);

  if (PROVIDER === 'brevo') {
    if (!process.env.BREVO_API_KEY) throw new Error('BREVO_API_KEY is not set');
    const sender = parseFrom(FROM);
    return post('https://api.brevo.com/v3/smtp/email', { 'api-key': process.env.BREVO_API_KEY, accept: 'application/json' }, {
      sender, to: [{ email: to, name }], subject, htmlContent: html, textContent: text
    });
  }

  if (PROVIDER === 'resend') {
    if (!process.env.RESEND_API_KEY) throw new Error('RESEND_API_KEY is not set');
    return post('https://api.resend.com/emails', { Authorization: `Bearer ${process.env.RESEND_API_KEY}` }, {
      from: FROM, to: [to], subject, html, text
    });
  }

  console.log(`[mail:console] to=${to} code=${code}`);
}

module.exports = { sendVerificationCode, PROVIDER };
