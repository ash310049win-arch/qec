import { ArrowUpRight, Compass, GraduationCap } from "lucide-react"

const RIASEC_URL = "https://site.quilonconsultancy.in/riasec-2026-premium-career-test/"

const STATES = [
  {
    name: "Study in Kerala",
    note: "College admissions 2027-28 across Kerala",
    href: "https://studyinkerala.com/",
  },
  {
    name: "Study in Bengaluru",
    note: "Colleges in Bangalore, Mysore and Mangalore",
    href: "https://studybengaluru.in/",
  },
  {
    name: "Study in Tamil Nadu",
    note: "Leading colleges across Tamil Nadu",
    href: "https://studyintamilnadu.college/",
  },
]

export function ExploreIndiaSection() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-[#1A1A1A] p-8 shadow-[0_30px_80px_-30px_rgba(214,38,42,0.45)] md:p-12">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/20 blur-[90px]"
            aria-hidden="true"
          />
          <div className="relative text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Quilon Initiatives
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white text-balance md:text-4xl">
              Find your career. Choose your college.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-white/60 text-pretty">
              Take our career interest test, or explore college admissions in Kerala, Bengaluru
              and Tamil Nadu through our dedicated sites.
            </p>
          </div>

          <div className="relative mt-10 grid gap-5 lg:grid-cols-4">
            <a
              href={RIASEC_URL}
              target="_blank"
              rel="noopener"
              className="group flex flex-col justify-between rounded-2xl border border-primary/40 bg-gradient-to-br from-primary/25 to-primary/5 p-6 transition-all hover:-translate-y-1 hover:border-primary lg:row-span-1"
            >
              <div>
                <Compass className="h-7 w-7 text-primary" />
                <h3 className="mt-4 font-heading text-xl font-bold text-white">
                  RIASEC Career Test
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  Discover the course and career that fit your interests, in about 10 minutes.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-white">
                Take the test
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>

            {STATES.map((state) => (
              <a
                key={state.href}
                href={state.href}
                target="_blank"
                rel="noopener"
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-6 transition-all hover:-translate-y-1 hover:border-primary/60 hover:bg-white/10"
              >
                <div>
                  <GraduationCap className="h-7 w-7 text-primary" />
                  <h3 className="mt-4 font-heading text-xl font-bold text-white">{state.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{state.note}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-white">
                  Visit site
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
