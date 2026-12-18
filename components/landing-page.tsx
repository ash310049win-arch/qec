import Link from "next/link"
import { ArrowRight, MessageCircle, Phone } from "lucide-react"
import { PageWrapper } from "@/components/page-wrapper"
import { JsonLd } from "@/components/json-ld"
import { Button } from "@/components/ui/button"
import { SITE_URL } from "@/lib/site-config"

export type LandingSection = { heading: string; body: string[] }
export type LandingFaq = { q: string; a: string }
export type LandingLink = { href: string; label: string }

type Props = {
  eyebrow: string
  title: string
  intro: string
  sections: LandingSection[]
  linksHeading: string
  links: LandingLink[]
  faqs: LandingFaq[]
  breadcrumbs: { name: string; path: string }[]
  lang?: string
}

export function LandingPage({
  eyebrow,
  title,
  intro,
  sections,
  linksHeading,
  links,
  faqs,
  breadcrumbs,
  lang,
}: Props) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.name,
      item: `${SITE_URL}${b.path}`,
    })),
  }
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }

  return (
    <PageWrapper>
      <JsonLd data={breadcrumbSchema} />
      {faqs.length > 0 && <JsonLd data={faqSchema} />}
      <div lang={lang}>
        <section className="bg-[#1A1A1A] py-20 lg:py-28">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              {eyebrow}
            </p>
            <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-white text-balance md:text-5xl">
              {title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-white/70 text-pretty">
              {intro}
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="px-8 text-base">
                <Link href="/book-consultation">
                  Book a Free Consultation
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <a
                href="https://wa.me/919207774401"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp +91 92077 74401
              </a>
            </div>
          </div>
        </section>

        <section className="bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-4xl px-6">
            {sections.map((section) => (
              <div key={section.heading} className="mb-12 last:mb-0">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  {section.heading}
                </h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="mt-4 leading-relaxed text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>

        {links.length > 0 && (
          <section className="bg-muted/40 py-16">
            <div className="mx-auto max-w-4xl px-6">
              <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                {linksHeading}
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex items-center justify-between rounded-xl border border-border bg-card px-5 py-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      {link.label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {faqs.length > 0 && (
          <section className="bg-background py-16 lg:py-20">
            <div className="mx-auto max-w-4xl px-6">
              <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                Frequently asked questions
              </h2>
              <div className="mt-8 divide-y divide-border rounded-2xl border border-border">
                {faqs.map((faq) => (
                  <div key={faq.q} className="p-6">
                    <h3 className="font-heading text-lg font-semibold text-foreground">{faq.q}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="bg-[#1A1A1A] py-16">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-white text-balance">
              Talk to a Quilon counsellor
            </h2>
            <p className="mt-4 leading-relaxed text-white/60">
              Free first consultation. Tell us your course, budget and timeline, and we will
              suggest realistic options.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="px-8 text-base">
                <Link href="/book-consultation">
                  Book a Free Consultation
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <a
                href="tel:+919497771392"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white"
              >
                <Phone className="h-4 w-4" /> +91 94977 71392
              </a>
            </div>
          </div>
        </section>
      </div>
    </PageWrapper>
  )
}
