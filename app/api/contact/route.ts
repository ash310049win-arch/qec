import { NextResponse } from "next/server"
import nodemailer from "nodemailer"
import { pushLeadToCrms } from "@/lib/crm"
import { esc, row, button, premiumLayout, BRAND } from "@/lib/mail-templates"

export const runtime = "nodejs"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Light in-memory limiter: 6 submissions per 10 minutes per visitor (per server instance).
const hits = new Map<string, number[]>()
function isRateLimited(key: string): boolean {
  const now = Date.now()
  const windowMs = 10 * 60 * 1000
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs)
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > 6
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a few minutes." },
      { status: 429 }
    )
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
  }

  // Spam trap: real visitors never see or fill this hidden field.
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ success: true })
  }

  const stringOf = (value: unknown, max = 300) =>
    typeof value === "string" ? value.replace(/[\r\n]+/g, " ").trim().slice(0, max) : ""

  const listOf = (value: unknown): string[] => {
    if (Array.isArray(value)) {
      return value
        .slice(0, 30)
        .map((item) => (typeof item === "string" ? item.trim().slice(0, 100) : ""))
        .filter(Boolean)
    }
    if (typeof value === "string" && value.trim()) return [value.trim().slice(0, 100)]
    return []
  }

  const name = stringOf(body.name)
  const email = stringOf(body.email)
  const phone = stringOf(body.phone)
  const message =
    typeof body.message === "string" ? body.message.trim().slice(0, 3000) : ""
  const educationLevel = stringOf(body.educationLevel)
  const country = stringOf(body.country)
  const intake = stringOf(body.intake)
  const studyLevel = stringOf(body.studyLevel)
  const address = stringOf(body.address) || stringOf(body.district)
  const destinations = listOf(body.destinations)
  const destination = stringOf(body.destination)
  const courseInterests = listOf(body.courseInterests)
  const educationLoan = stringOf(body.educationLoan)
  const coaching = stringOf(body.coaching)

  if (!name || !email || !phone) {
    return NextResponse.json(
      { error: "Name, email, and phone are required." },
      { status: 400 }
    )
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 })
  }

  // 1) Hand the lead to the CRMs first so it is never lost, even if the email fails.
  const crmCount = await pushLeadToCrms({
    source: "quilonconsultancy.in",
    form: "website-contact",
    name,
    phone,
    email,
    study_level: studyLevel,
    education_level: educationLevel,
    location: address,
    destinations: destinations.length ? destinations : destination ? [destination] : country ? [country] : [],
    courses: courseInterests,
    intake,
    education_loan: educationLoan,
    coaching,
    message,
    submitted_at: new Date().toISOString(),
  })

  const smtpUser = process.env.SMTP_USER
  const smtpPass = process.env.SMTP_PASS
  const recipient = process.env.CONTACT_EMAIL || smtpUser

  if (!smtpUser || !smtpPass) {
    console.error("Contact API: SMTP_USER or SMTP_PASS is not configured.")
    if (crmCount > 0) return NextResponse.json({ success: true })
    return NextResponse.json(
      { error: "The email service is not configured yet. Please contact us directly." },
      { status: 500 }
    )
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  })

  const subject = `New consultation inquiry — ${name}`

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone}`,
    studyLevel ? `Current Study Level: ${studyLevel}` : "",
    educationLevel ? `Current Education Level: ${educationLevel}` : "",
    address ? `Where They Live: ${address}` : "",
    destinations.length > 0 ? `Desired Destinations: ${destinations.join(", ")}` : "",
    destination ? `Desired Destination: ${destination}` : "",
    country ? `Desired Country: ${country}` : "",
    courseInterests.length > 0 ? `Field of Study / Course Interest: ${courseInterests.join(", ")}` : "",
    intake ? `Target Intake: ${intake}` : "",
    educationLoan ? `Interested in Education Loan: ${educationLoan}` : "",
    coaching ? `Interested in Coaching Services: ${coaching}` : "",
    ...(message ? ["", "Message:", message] : []),
  ]
    .filter((line) => line !== "")
    .join("\n")

  const waDigits = phone.replace(/\D/g, "")
  const wa = `https://wa.me/${waDigits.length === 10 ? `91${waDigits}` : waDigits}`
  const rows = [
    row("Name", `<strong>${esc(name)}</strong>`),
    row("Phone / WhatsApp", `<a href="tel:${esc(phone)}" style="color:${BRAND.red};font-weight:bold;text-decoration:none;">${esc(phone)}</a>`),
    row("Email", `<a href="mailto:${esc(email)}" style="color:${BRAND.red};text-decoration:none;">${esc(email)}</a>`),
    studyLevel ? row("Study level", esc(studyLevel)) : "",
    educationLevel ? row("Education level", esc(educationLevel)) : "",
    address ? row("Lives in", esc(address)) : "",
    destinations.length > 0 ? row("Destinations", esc(destinations.join(", "))) : "",
    destination ? row("Destination", esc(destination)) : "",
    country ? row("Country", esc(country)) : "",
    courseInterests.length > 0 ? row("Course interest", esc(courseInterests.join(", "))) : "",
    intake ? row("Target intake", esc(intake)) : "",
    educationLoan ? row("Education loan", esc(educationLoan)) : "",
    coaching ? row("Coaching", esc(coaching)) : "",
  ].join("")

  const teamBody = `
    <p style="margin:0 0 18px;color:${BRAND.muted};">A student has just sent an inquiry. Please call within one working day.${
      crmCount > 0 ? " The lead is already in the CRM." : ""
    }</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
    ${
      message
        ? `<div style="margin-top:18px;padding:16px 18px;background:${BRAND.ivory};border-left:4px solid ${BRAND.red};border-radius:6px;font-size:14px;line-height:1.6;white-space:pre-wrap;">${esc(message)}</div>`
        : ""
    }
    <div style="margin-top:22px;">${button(`tel:${phone}`, "Call now")}${button(wa, "WhatsApp", false)}</div>`

  const firstName = name.split(" ")[0] || name
  const studentBody = `
    <p style="margin:0 0 14px;">Dear ${esc(firstName)},</p>
    <p style="margin:0 0 14px;">Thank you for contacting <strong>Quilon Educational Consultancy</strong>. We have received your inquiry, and one of our counsellors will call you on <strong>${esc(phone)}</strong> within one working day.</p>
    <p style="margin:0 0 8px;font-weight:bold;color:${BRAND.ink};">What happens next</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;">
      <tr><td style="padding:6px 0;"><strong style="color:${BRAND.red};">1.</strong>&nbsp; A counsellor calls you to understand your goals, marks and budget.</td></tr>
      <tr><td style="padding:6px 0;"><strong style="color:${BRAND.red};">2.</strong>&nbsp; We shortlist suitable countries and universities with costs and intakes.</td></tr>
      <tr><td style="padding:6px 0;"><strong style="color:${BRAND.red};">3.</strong>&nbsp; We guide you through applications, scholarships and your student visa.</td></tr>
    </table>
    <div style="margin:24px 0 0;">${button("https://www.quilonconsultancy.in/destinations", "Explore Destinations")}${button("https://wa.me/919207774401", "WhatsApp Us", false)}</div>
    <p style="margin:22px 0 0;font-size:13px;color:${BRAND.muted};">Need us sooner? Call <a href="tel:+919497771392" style="color:${BRAND.ink};font-weight:bold;text-decoration:none;">9497 771 392</a>.</p>`

  const results = await Promise.allSettled([
    transporter.sendMail({
      from: `"Quilon Educational Consultancy" <${smtpUser}>`,
      to: recipient,
      bcc: process.env.OWNER_BCC || "sunil2balan@gmail.com",
      replyTo: email,
      subject,
      text,
      html: premiumLayout({
        preheader: `${name} · ${phone}`,
        eyebrow: "New lead",
        heading: "New consultation inquiry",
        body: teamBody,
      }),
    }),
    transporter.sendMail({
      from: `"Quilon Educational Consultancy" <${smtpUser}>`,
      to: email,
      bcc: process.env.OWNER_BCC || "sunil2balan@gmail.com",
      replyTo: recipient,
      subject: "We received your inquiry — Quilon Educational Consultancy",
      text: `Dear ${firstName},\n\nThank you for contacting Quilon Educational Consultancy. A counsellor will call you on ${phone} within one working day.\n\nQuilon Educational Consultancy\n9497 771 392 / 9207 774 401\nhttps://www.quilonconsultancy.in`,
      html: premiumLayout({
        preheader: "A counsellor will call you within one working day.",
        eyebrow: "Inquiry received",
        heading: "Thank you, we will call you soon",
        body: studentBody,
      }),
    }),
  ])

  if (results[0].status === "fulfilled" || crmCount > 0) {
    return NextResponse.json({ success: true })
  }
  console.error("Contact API: failed to send email.", results[0])
  return NextResponse.json(
    { error: "We couldn't send your message. Please try again later." },
    { status: 500 }
  )
}
