import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site-config"
import { COUNTRIES } from "@/lib/destinations-data"
import { articles } from "@/app/resources/articles"
import { DISTRICTS, PLACES } from "@/lib/landing-data"

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/services`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/process`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/destinations`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/success-stories`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/resources`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/career-matcher`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/book-consultation`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ]

  const destinationRoutes: MetadataRoute.Sitemap = COUNTRIES.map((country) => ({
    url: `${SITE_URL}/destinations/${country.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.9,
  }))

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${SITE_URL}/resources/${article.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }))

  const keralaRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/study-abroad-consultants`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    ...DISTRICTS.map((d) => ({
      url: `${SITE_URL}/study-abroad-consultants/${d.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ]

  const diasporaRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/malayalis-abroad`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/malayalam`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    ...PLACES.map((p) => ({
      url: `${SITE_URL}/malayalis-abroad/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]

  return [...staticRoutes, ...keralaRoutes, ...diasporaRoutes, ...destinationRoutes, ...articleRoutes]
}
