import type { Metadata } from "next"
import { LandingPage } from "@/components/landing-page"
import { PLACES } from "@/lib/landing-data"
import { DEFAULT_OG_IMAGE } from "@/lib/site-config"

const description =
  "Study abroad and Kerala admission guidance for Malayali families in the Gulf, UK, Canada, Australia, USA, Germany and Asia. Free online counselling from Quilon."

export const metadata: Metadata = {
  title: "Study Guidance for Malayalis Abroad (NRI)",
  description,
  alternates: { canonical: "/malayalis-abroad" },
  openGraph: {
    title: "Study Guidance for Malayalis Abroad (NRI) | Quilon",
    description,
    url: "/malayalis-abroad",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function Page() {
  return (
    <LandingPage
      eyebrow="Malayalis worldwide"
      title="Study Guidance for Malayali Families Abroad"
      intro="Living outside Kerala should not make your child's education plan harder. Quilon guides Malayali families anywhere in the world, online, in Malayalam and English."
      sections={[
        {
          heading: "One team for Kerala, India and overseas",
          body: [
            "We help you compare studying in Kerala, in other Indian states and abroad, then support you through applications, scholarships, loans and visas.",
          ],
        },
      ]}
      linksHeading="Choose your country"
      links={PLACES.map((p) => ({
        href: `/malayalis-abroad/${p.slug}`,
        label: `Malayalis in ${p.name}`,
      }))}
      faqs={[
        {
          q: "Can NRI families get counselling without visiting Kerala?",
          a: "Yes. Book a free consultation online. Counselling is by phone, WhatsApp or video call.",
        },
      ]}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Malayalis abroad", path: "/malayalis-abroad" },
      ]}
    />
  )
}
