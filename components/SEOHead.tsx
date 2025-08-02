"use client"

import Head from "next/head"
import type { SEOSettings } from "@/types/sanity"

interface SEOHeadProps {
  title?: string
  description?: string
  keywords?: string
  canonicalUrl?: string
  ogImage?: string
  structuredData?: object
  seoSettings?: SEOSettings | null
}

export default function SEOHead({
  title = "CompareHub - Best Product Comparisons & Reviews",
  description = "Compare the best products in tech, lifestyle, travel, and more. Find the perfect product with our detailed comparisons and Amazon affiliate recommendations.",
  keywords = "product comparison, reviews, amazon affiliate, best products, tech reviews",
  canonicalUrl,
  ogImage = "/og-image.jpg",
  structuredData,
  seoSettings,
}: SEOHeadProps) {
  // Use SEO settings from Sanity if available
  const finalTitle = title.includes("CompareHub") ? title : `${title} | ${seoSettings?.siteName || "CompareHub"}`
  const finalDescription = description || seoSettings?.defaultMetaDescription
  const finalKeywords = keywords || (seoSettings?.defaultKeywords || []).join(", ")
  const finalOgImage = ogImage || seoSettings?.ogImage

  return (
    <Head>
      <title>{finalTitle}</title>
      <meta name="description" content={finalDescription} />
      <meta name="keywords" content={finalKeywords} />

      {/* Open Graph */}
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:image" content={finalOgImage} />
      <meta property="og:type" content="website" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={finalOgImage} />
      {seoSettings?.twitterHandle && <meta name="twitter:site" content={seoSettings.twitterHandle} />}

      {/* Canonical URL */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Structured Data */}
      {structuredData && <script type="application/ld+json">{JSON.stringify(structuredData)}</script>}

      {/* Additional SEO Meta Tags */}
      <meta name="robots" content="index, follow" />
      <meta name="author" content={seoSettings?.siteName || "CompareHub"} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta httpEquiv="Content-Language" content="en" />
    </Head>
  )
}
