/**
 * Hand a website lead to the Quilon CRMs.
 * Every secret comes from environment variables, nothing is stored in code.
 *
 *   Telecalling CRM (Quilon 360):   CRM_LEAD_URL, CRM_LEAD_KEY
 *   Study Abroad CRM + ERP:         STUDYABROAD_CRM_URL (the full webhook address, its key is part of the URL;
 *                                   STUDYABROAD_CRM_KEY is optional and normally left empty)
 *
 * Same staff member in both CRMs: the Study Abroad CRM is asked first and picks the staff member
 * (its own round robin). Its answer carries that person's name, which is then sent to the
 * Telecalling CRM as "counsellor" so it assigns the lead to the same person.
 *
 * A CRM that is not configured is skipped. A CRM that is down never blocks the form or the email.
 */

type CrmTarget = {
  name: string
  url?: string
  key?: string
  /** Adds the field names that CRM expects on top of the common lead fields. */
  shape?: (lead: Record<string, unknown>) => Record<string, unknown>
}

type PostResult = { ok: boolean; assignee: string; raw: string }

const first = (v: unknown): string =>
  Array.isArray(v) ? String(v[0] ?? "") : typeof v === "string" ? v : ""
const joined = (v: unknown): string =>
  Array.isArray(v) ? v.filter(Boolean).join(", ") : typeof v === "string" ? v : ""

/** Study Abroad CRM universal webhook: name, phone, email, city, country, course, message, campaign, utm_source. */
function studyAbroadShape(lead: Record<string, unknown>): Record<string, unknown> {
  const extra = [
    lead.study_level && `Study level: ${lead.study_level}`,
    lead.education_level && `Education: ${lead.education_level}`,
    lead.intake && `Intake: ${lead.intake}`,
    lead.education_loan && `Education loan: ${lead.education_loan}`,
    lead.coaching && `Coaching: ${lead.coaching}`,
  ].filter(Boolean)
  const message = [lead.message, ...extra].filter(Boolean).join("\n")
  return {
    ...lead,
    city: lead.location ?? "",
    country: first(lead.destinations),
    course: joined(lead.courses),
    message,
    campaign: "website-contact",
    utm_source: "quilonconsultancy.in",
    // asks the CRM to answer with the staff member straight away, before it sends its alert mails
    early_reply: true,
  }
}

function targets(): CrmTarget[] {
  return [
    {
      name: "telecalling",
      url: process.env.CRM_LEAD_URL,
      key: process.env.CRM_LEAD_KEY,
    },
    {
      name: "study-abroad",
      url: process.env.STUDYABROAD_CRM_URL,
      key: process.env.STUDYABROAD_CRM_KEY,
      shape: studyAbroadShape,
    },
  ].filter((t) => Boolean(t.url))
}

async function post(
  target: CrmTarget,
  lead: Record<string, unknown>,
  timeoutMs = 4500,
): Promise<PostResult> {
  try {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeoutMs)
    const res = await fetch(target.url as string, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(target.key
          ? { Authorization: `Bearer ${target.key}`, "X-API-Key": target.key }
          : {}),
      },
      body: JSON.stringify(target.shape ? target.shape(lead) : lead),
      signal: controller.signal,
    })
    clearTimeout(timer)
    if (!res.ok) console.error(`CRM hand-off (${target.name}) answered`, res.status)
    let raw = res.ok ? "" : `HTTP ${res.status}`
    let assignee = ""
    if (res.ok) {
      try {
        raw = await res.text()
        const body = JSON.parse(raw) as { assigned_to?: unknown }
        if (typeof body.assigned_to === "string") assignee = body.assigned_to.trim()
      } catch {
        // the CRM answered without JSON: nothing to read, the lead was still accepted
      }
    }
    return { ok: res.ok, assignee, raw }
  } catch (error) {
    console.error(`CRM hand-off (${target.name}) failed`, error)
    return { ok: false, assignee: "", raw: `error: ${error instanceof Error ? error.name : "unknown"}` }
  }
}

/** Sends the lead to every configured CRM. Returns how many accepted it. */
export async function pushLeadToCrms(lead: Record<string, unknown>): Promise<number> {
  const list = targets()
  if (list.length === 0) return 0

  const leader = list.find((t) => t.name === "study-abroad")
  const followers = list.filter((t) => t !== leader)

  let accepted = 0
  let counsellor = ""
  let reply = ""
  if (leader) {
    // The Study Abroad CRM also sends its alert mails before it answers, so it gets more time.
    const r = await post(leader, lead, 7000)
    if (r.ok) accepted += 1
    counsellor = r.assignee
    reply = r.raw.slice(0, 150) // TEMPORARY diagnostic, removed once the hand-off is confirmed
  }

  const results = await Promise.all(
    followers.map((t) =>
      post(t, { ...lead, ...(counsellor ? { counsellor } : {}), crm_reply: reply || "(no reply)" }, 3000),
    ),
  )
  return accepted + results.filter((r) => r.ok).length
}
