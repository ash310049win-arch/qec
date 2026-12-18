import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { LandingPage } from "@/components/landing-page"
import { PLACES, getPlace, DESTINATION_NAMES } from "@/lib/landing-data"
import { DEFAULT_OG_IMAGE } from "@/lib/site-config"

type Props = { params: Promise<{ place: string }> }

export function generateStaticParams() {
  return PLACES.map((p) => ({ place: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { place: slug } = await params
  const place = getPlace(slug)
  if (!place) return {}
  const path = `/malayalis-abroad/${place.slug}`
  const title = `Study Guidance for Malayalis in ${place.name}`
  const description = `Online study abroad and Kerala admission guidance for Malayali families in ${place.name}. Free counselling in Malayalam and English from Quilon Educational Consultancy.`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Quilon`,
      description,
      url: path,
      type: "website",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: `${title} | Quilon`, description },
  }
}

export default async function PlacePage({ params }: Props) {
  const { place: slug } = await params
  const place = getPlace(slug)
  if (!place) notFound()

  const others = PLACES.filter((p) => p.slug !== place.slug).slice(0, 6)

  return (
    <LandingPage
      eyebrow="For Malayali families"
      title={`Study Guidance for Malayalis in ${place.name}`}
      intro={`Quilon Educational Consultancy is a Kerala-based consultancy. We guide Malayali students and parents in ${place.name} on universities, courses, scholarships and visas, in Malayalam and English.`}
      sections={[
        {
          heading: `Why Malayali families in ${place.name} choose Quilon`,
          body: [
            place.angle,
            "You do not need to travel to Kerala to start. Book a consultation, share the student's marks and goals, and we will explain the options, costs and timelines clearly.",
          ],
        },
        {
          heading: "Kerala admissions and study abroad, in one place",
          body: [
            "Whether the plan is a degree in Kerala or another Indian state, or a university overseas, one team can guide you from the first conversation to the final visa. Our offices in Kerala are open for family visits during your holidays.",
          ],
        },
      ]}
      linksHeading="Where to go next"
      links={[
        ...place.focus.map((s) => ({
          href: `/destinations/${s}`,
          label: `Study in ${DESTINATION_NAMES[s] ?? s}`,
        })),
        { href: "/study-abroad-consultants", label: "Our offices and Kerala districts" },
        { href: "/career-matcher", label: "Find the right course with our Course Finder" },
        ...others.map((p) => ({
          href: `/malayalis-abroad/${p.slug}`,
          label: `Malayalis in ${p.name}`,
        })),
      ]}
      faqs={[
        {
          q: `Can I get counselling from ${place.name}?`,
          a: "Yes. Book a free consultation online and tell us a convenient time. Counselling is by phone, WhatsApp or video call.",
        },
        {
          q: "Do you guide students on admissions inside Kerala and India too?",
          a: "Yes. We guide on both study abroad and admissions in Kerala and other Indian states, so you can compare options before you decide.",
        },
        {
          q: "Which language is counselling in?",
          a: "Malayalam and English.",
        },
      ]}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Malayalis abroad", path: "/malayalis-abroad" },
        { name: place.name, path: `/malayalis-abroad/${place.slug}` },
      ]}
    />
  )
}
