/** Premium HTML email layout for quilonconsultancy.in. Nothing typed by a visitor is ever inserted as raw HTML. */

export function esc(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

export const BRAND = {
  ink: "#1a1a1a",
  red: "#d6262a",
  gold: "#c9a84c",
  ivory: "#f6f2ee",
  paper: "#ffffff",
  muted: "#7a6f68",
  line: "rgba(26,26,26,0.09)",
}

const SITE = "https://www.quilonconsultancy.in"

export function premiumLayout(opts: {
  preheader: string
  eyebrow: string
  heading: string
  body: string
}) {
  const sent = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  })
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(opts.heading)}</title></head>
<body style="margin:0;padding:0;background:${BRAND.ivory};">
<span style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${esc(opts.preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.ivory};padding:28px 12px;">
<tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:${BRAND.paper};border-radius:14px;overflow:hidden;border:1px solid ${BRAND.line};font-family:Arial,Helvetica,sans-serif;color:${BRAND.ink};">
  <tr><td style="background:${BRAND.ink};padding:30px 36px 26px;">
    <img src="${SITE}/images/qec-logo.png" alt="Quilon Educational Consultancy" height="44" style="display:block;height:44px;width:auto;border:0;">
    <div style="margin-top:12px;font-size:11px;letter-spacing:2.4px;text-transform:uppercase;color:${BRAND.gold};">Study Abroad &middot; Kerala &middot; India</div>
  </td></tr>
  <tr><td style="height:4px;background:${BRAND.red};font-size:0;line-height:0;">&nbsp;</td></tr>
  <tr><td style="padding:34px 36px 8px;">
    <div style="font-size:11px;letter-spacing:2.2px;text-transform:uppercase;color:${BRAND.red};font-weight:bold;">${esc(opts.eyebrow)}</div>
    <h1 style="margin:10px 0 0;font-family:Georgia,'Times New Roman',serif;font-size:26px;line-height:1.25;color:${BRAND.ink};">${esc(opts.heading)}</h1>
  </td></tr>
  <tr><td style="padding:10px 36px 30px;font-size:15px;line-height:1.65;">${opts.body}</td></tr>
  <tr><td style="background:${BRAND.ink};padding:24px 36px;font-size:12px;line-height:1.7;color:rgba(255,255,255,0.7);">
    <div style="color:#ffffff;font-weight:bold;font-size:13px;">Quilon Educational Consultancy Pvt. Ltd.</div>
    <div>Ampalakara (Head Office) &middot; Kottarakara &middot; Kollam &middot; Anchal &middot; Karunagappally &middot; Adimali &middot; Trivandrum</div>
    <div style="margin-top:6px;">Call <a href="tel:+919497771392" style="color:${BRAND.gold};text-decoration:none;">9497 771 392</a> / <a href="tel:+919207774401" style="color:${BRAND.gold};text-decoration:none;">9207 774 401</a></div>
    <div style="margin-top:6px;"><a href="${SITE}" style="color:${BRAND.gold};text-decoration:none;">www.quilonconsultancy.in</a></div>
  </td></tr>
</table>
<div style="margin-top:14px;font-size:11px;color:#9a8f88;text-align:center;">Sent ${esc(sent)} IST</div>
</td></tr></table>
</body></html>`
}

export function row(label: string, value: string) {
  return `<tr>
    <td style="padding:10px 0;width:170px;vertical-align:top;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:${BRAND.muted};font-weight:bold;border-bottom:1px solid ${BRAND.line};">${esc(label)}</td>
    <td style="padding:10px 0;vertical-align:top;font-size:15px;color:${BRAND.ink};border-bottom:1px solid ${BRAND.line};">${value}</td>
  </tr>`
}

export function button(href: string, label: string, primary = true) {
  const bg = primary ? BRAND.red : BRAND.ink
  return `<a href="${esc(href)}" style="display:inline-block;background:${bg};color:#ffffff;text-decoration:none;font-weight:bold;font-size:14px;padding:13px 26px;border-radius:999px;margin:4px 8px 4px 0;">${esc(label)}</a>`
}
