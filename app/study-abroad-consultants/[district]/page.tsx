import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { LandingPage } from "@/components/landing-page"
import { DISTRICTS, getDistrict, DESTINATION_NAMES } from "@/lib/landing-data"
import { DEFAULT_OG_IMAGE } from "@/lib/site-config"

type Props = { params: Promise<{ district: string }> }

const TOP_DESTINATIONS = ["canada", "united-kingdom", "germany", "australia", "ireland", "usa"]

export function generateStaticParams() {
  return DISTRICTS.map((d) => ({ district: d.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { district: slug } = await params
  const district = getDistrict(slug)
  if (!district) return {}
  const path = `/study-abroad-consultants/${district.slug}`
  const title = `Study Abroad Consultants in ${district.name}`
  const description = `Study abroad guidance for ${district.name} students: universities, visas, IELTS and scholarships. Free counselling from Kerala's Quilon Educational Consultancy.`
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

export default async function DistrictPage({ params }: Props) {
  const { district: slug } = await params
  const district = getDistrict(slug)
  if (!district) notFound()

  const others = DISTRICTS.filter((d) => d.slug !== district.slug).slice(0, 6)

  return (
    <LandingPage
      eyebrow={`${district.name}, Kerala`}
      title={`Study Abroad Consultants in ${district.name}`}
      intro={`Students from ${district.cities} and across ${district.name} district come to Quilon Educational Consultancy for honest advice on universities, courses, visas and scholarships abroad.`}
      sections={[
        {
          heading: `How Quilon helps students from ${district.name}`,
          body: [
            "A good study abroad plan starts with your marks, your budget and the career you want, not with a country picked at random. We sit with you and your parents, shortlist universities that suit your profile, and explain the real costs and visa conditions before you commit.",
            "Our team supports you through every stage: course and university selection, application and statement of purpose, scholarships and education loan guidance, student visa filing and interview preparation, and pre-departure advice.",
          ],
        },
        {
          heading: "Meet us or talk online",
          body: [
            district.reach,
            "Our head office is in Ampalakara, Kottarakara, and we have branches in Kollam, Anchal, Karunagappally, Adimali and Trivandrum. Counselling is available in Malayalam and English.",
          ],
        },
      ]}
      linksHeading="Popular study destinations"
      links={[
        ...TOP_DESTINATIONS.map((slug) => ({
          href: `/destinations/${slug}`,
          label: `Study in ${DESTINATION_NAMES[slug]}`,
        })),
        { href: "/career-matcher", label: "Find the right course with our Course Finder" },
        { href: "/malayalis-abroad", label: "Guidance for Malayali families abroad" },
        ...others.map((d) => ({
          href: `/study-abroad-consultants/${d.slug}`,
          label: `Study abroad consultants in ${d.name}`,
        })),
      ]}
      faqs={[
        {
          q: `Do you counsel students from ${district.name}?`,
          a: `Yes. We guide students from every district in Kerala. ${district.reach}`,
        },
        {
          q: "Is the first consultation free?",
          a: "Yes. The first consultation and profile evaluation are free, and you can book it online.",
        },
        {
          q: "Which countries can I choose from?",
          a: "We guide students on the USA, Canada, the UK, Australia, Germany, Ireland, New Zealand, France, the Netherlands, Japan, Singapore, Malaysia, South Korea, Poland and more. The right country depends on your course, budget and goals.",
        },
      ]}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Study abroad consultants in Kerala", path: "/study-abroad-consultants" },
        { name: district.name, path: `/study-abroad-consultants/${district.slug}` },
      ]}
    />
  )
}
