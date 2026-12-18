import type { Metadata } from "next"
import { LandingPage } from "@/components/landing-page"
import { DEFAULT_OG_IMAGE } from "@/lib/site-config"

const description =
  "വിദേശ പഠനത്തിന് കേരളത്തിലെ വിശ്വസ്ത കൺസൾട്ടൻസി. യൂണിവേഴ്സിറ്റി അഡ്മിഷൻ, വിസ, IELTS, സ്കോളർഷിപ്പ് എന്നിവയിൽ സൗജന്യ കൗൺസലിംഗ്."

export const metadata: Metadata = {
  title: "വിദേശ പഠനം: Quilon Educational Consultancy",
  description,
  alternates: {
    canonical: "/malayalam",
    languages: { "en-IN": "/", "ml-IN": "/malayalam" },
  },
  openGraph: {
    title: "വിദേശ പഠനം | Quilon Educational Consultancy",
    description,
    url: "/malayalam",
    type: "website",
    locale: "ml_IN",
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function Page() {
  return (
    <LandingPage
      lang="ml"
      eyebrow="കേരളം · ഇന്ത്യ · ഗൾഫ്"
      title="വിദേശ പഠനത്തിന് വിശ്വസ്ത മാർഗനിർദേശം"
      intro="കേരളത്തിലെ ഏഴ് ഓഫീസുകളിലൂടെയും ഓൺലൈനിലൂടെയും Quilon Educational Consultancy വിദ്യാർത്ഥികളെ ശരിയായ രാജ്യം, കോഴ്സ്, യൂണിവേഴ്സിറ്റി എന്നിവ തിരഞ്ഞെടുക്കാൻ സഹായിക്കുന്നു."
      sections={[
        {
          heading: "ഞങ്ങൾ എങ്ങനെ സഹായിക്കുന്നു",
          body: [
            "നിങ്ങളുടെ മാർക്കും ബജറ്റും ലക്ഷ്യവും അടിസ്ഥാനമാക്കി കോഴ്സും യൂണിവേഴ്സിറ്റിയും തിരഞ്ഞെടുക്കാൻ ഞങ്ങൾ സഹായിക്കുന്നു. അപേക്ഷ തയ്യാറാക്കൽ, സ്കോളർഷിപ്പ്, വിദ്യാഭ്യാസ വായ്പ, സ്റ്റുഡന്റ് വിസ ഫയലിംഗ്, ഇന്റർവ്യൂ പരിശീലനം, പുറപ്പെടുന്നതിന് മുമ്പുള്ള മാർഗനിർദേശം എന്നിവയും നൽകുന്നു.",
          ],
        },
        {
          heading: "ഗൾഫിലും വിദേശത്തുമുള്ള മലയാളികൾക്ക്",
          body: [
            "നാട്ടിൽ വരാതെ തന്നെ ഓൺലൈനായി കൗൺസലിംഗ് എടുക്കാം. മലയാളത്തിലും ഇംഗ്ലീഷിലും സംസാരിക്കാം. ആദ്യത്തെ കൺസൾട്ടേഷൻ സൗജന്യമാണ്.",
          ],
        },
      ]}
      linksHeading="കൂടുതൽ അറിയാൻ"
      links={[
        { href: "/book-consultation", label: "സൗജന്യ കൺസൾട്ടേഷൻ ബുക്ക് ചെയ്യുക" },
        { href: "/study-abroad-consultants", label: "കേരളത്തിലെ ജില്ലകൾ" },
        { href: "/malayalis-abroad", label: "വിദേശത്തുള്ള മലയാളികൾക്ക്" },
        { href: "/destinations", label: "പഠിക്കാവുന്ന രാജ്യങ്ങൾ" },
      ]}
      faqs={[
        {
          q: "ആദ്യത്തെ കൺസൾട്ടേഷൻ സൗജന്യമാണോ?",
          a: "അതെ. ആദ്യത്തെ കൺസൾട്ടേഷനും പ്രൊഫൈൽ വിലയിരുത്തലും സൗജന്യമാണ്.",
        },
        {
          q: "ഓൺലൈനായി കൗൺസലിംഗ് ലഭിക്കുമോ?",
          a: "ലഭിക്കും. ഫോൺ, വാട്സ്ആപ്പ്, വീഡിയോ കോൾ എന്നിവ വഴി കൗൺസലിംഗ് എടുക്കാം.",
        },
      ]}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "മലയാളം", path: "/malayalam" },
      ]}
    />
  )
}
