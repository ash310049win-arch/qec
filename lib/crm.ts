/**
 * Hand a website lead to the Quilon CRMs.
 * Every secret comes from environment variables, nothing is stored in code.
 *
 *   Telecalling CRM (Quilon 360):   CRM_LEAD_URL, CRM_LEAD_KEY
 *   Study Abroad CRM + ERP:         STUDYABROAD_CRM_URL, STUDYABROAD_CRM_KEY
 *
 * A CRM that is not configured is skipped. A CRM that is down never blocks the form or the email.
 */

type CrmTarget = { name: string; url?: string; key?: string }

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
      body: JSON.stringify(lead),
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
