import type { ReactNode } from "react"
import type { Metadata } from "next"
import { DEFAULT_OG_IMAGE } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "About Us | Study Abroad Consultants in Kerala",
  description:
    "Over 10 years guiding Kerala students to universities worldwide. Meet the Quilon team: admission and visa counsellors serving students across Kerala and India.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Quilon Educational Consultancy | Study Abroad Consultants in Kerala",
    description:
      "Over 10 years guiding Kerala students to universities worldwide. Meet the Quilon team: admission and visa counsellors serving students across Kerala and India.",
    url: "/about",
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function AboutLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
