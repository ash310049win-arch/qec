import type { Metadata } from "next"
import { LandingPage } from "@/components/landing-page"
import { DISTRICTS } from "@/lib/landing-data"
import { DEFAULT_OG_IMAGE } from "@/lib/site-config"

const description =
  "Study abroad consultants for all 14 districts of Kerala. Free counselling on universities, visas, IELTS and scholarships from Quilon Educational Consultancy."

export const metadata: Metadata = {
  title: "Study Abroad Consultants in Kerala",
  description,
  alternates: { canonical: "/study-abroad-consultants" },
  openGraph: {
    title: "Study Abroad Consultants in Kerala | Quilon",
    description,
    url: "/study-abroad-consultants",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function Page() {
  return (
    <LandingPage
      eyebrow="Kerala"
      title="Study Abroad Consultants in Kerala"
      intro="Quilon Educational Consultancy guides students from every district of Kerala to the right university, course and visa, with seven offices and online counselling in Malayalam and English."
      sections={[
        {
          heading: "Guidance from application to arrival",
          body: [
            "We help you choose a country and course that fit your marks and budget, prepare your applications, arrange scholarships and loans, file your student visa and get ready for departure.",
          ],
        },
      ]}
      linksHeading="Choose your district"
      links={DISTRICTS.map((d) => ({
        href: `/study-abroad-consultants/${d.slug}`,
        label: `${d.name} (${d.cities.split(",")[0]})`,
      }))}
      faqs={[
        {
          q: "Where are Quilon's offices?",
          a: "Our head office is in Ampalakara, Kottarakara. We also have branches in Kollam, Anchal, Karunagappally, Adimali and Trivandrum, and we counsel students from all Kerala districts online.",
        },
      ]}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Study abroad consultants in Kerala", path: "/study-abroad-consultants" },
      ]}
    />
  )
}
