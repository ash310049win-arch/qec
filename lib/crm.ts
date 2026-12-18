/**
 * Hand a website lead to the Quilon CRMs.
 * Every secret comes from environment variables, nothing is stored in code.
 *
 *   Telecalling CRM (Quilon 360):   CRM_LEAD_URL, CRM_LEAD_KEY
 *   Study Abroad CRM + ERP:         STUDYABROAD_CRM_URL (the full webhook address, its key is part of the URL;
 *                                   STUDYABROAD_CRM_KEY is optional and normally left empty)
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

async function post(target: CrmTarget, lead: Record<string, unknown>): Promise<boolean> {
  try {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 6000)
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
    return res.ok
  } catch (error) {
    console.error(`CRM hand-off (${target.name}) failed`, error)
    return false
  }
}

/** Sends to every configured CRM in parallel. Returns how many accepted the lead. */
export async function pushLeadToCrms(lead: Record<string, unknown>): Promise<number> {
  const list = targets()
  if (list.length === 0) return 0
  const results = await Promise.all(list.map((t) => post(t, lead)))
  return results.filter(Boolean).length
}
