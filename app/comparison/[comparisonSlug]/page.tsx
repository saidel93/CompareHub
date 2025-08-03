import type { Metadata } from 'next'
import { client } from '@/lib/sanity'
import { COMPARISON_BY_SLUG_QUERY, SEO_SETTINGS_QUERY } from '@/lib/queries'
import type { ComparisonDetail, SEOSettings } from '@/types/sanity'
import ComparisonClientPage from './ComparisonClient'

// Generate dynamic metadata for comparison pages
export async function generateMetadata({
  params,
}: {
  params: { comparisonSlug: string }
}): Promise<Metadata> {
  const comparisonSlug = params.comparisonSlug
  const comparison: ComparisonDetail | null = await client.fetch(
    COMPARISON_BY_SLUG_QUERY,
    {
      slug: comparisonSlug,
    }
  )
  const seoSettings: SEOSettings | null = await client.fetch(SEO_SETTINGS_QUERY)

  const siteName = seoSettings?.siteName || 'CompareHub'
  const siteUrl = seoSettings?.siteUrl || 'https://comparehub.com'
  const twitterHandle = seoSettings?.twitterHandle || '@comparehub'
  const defaultKeywords = seoSettings?.defaultKeywords || []
  const defaultOgImage = seoSettings?.ogImage
    ? { url: seoSettings.ogImage, width: 1200, height: 630, alt: siteName }
    : undefined

  const title =
    comparison?.seo?.metaTitle ||
    `${comparison?.title || 'Product Comparison'} - Compare & Buy | ${siteName}`
  const description =
    comparison?.seo?.metaDescription ||
    `${comparison?.description || 'Detailed comparison to help you choose the best product.'}`
  const keywords =
    (comparison?.seo?.keywords || []).join(', ') ||
    `${comparison?.title?.toLowerCase() || ''}, product comparison, reviews, ${defaultKeywords.join(', ')}`

  // JSON-LD Structured Data for Product Comparison Page [^3]
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product', // Or "Review" or "Article" depending on primary content
    name: comparison?.title || title,
    description: comparison?.description || description,
    image: comparison?.imageUrl || defaultOgImage?.url,
    url: `${siteUrl}/comparison/${comparisonSlug}`,
    aggregateRating: comparison?.rating
      ? {
          '@type': 'AggregateRating',
          ratingValue: comparison.rating.toFixed(1),
          reviewCount: comparison.productCount || 1, // Assuming productCount can act as review count for comparison
        }
      : undefined,
    // Add offers, brand, etc. if applicable from your comparison data
    // offers: {
    //   "@type": "Offer",
    //   price: comparison?.priceRange,
    //   priceCurrency: "USD", // Adjust currency as needed
    //   availability: "https://schema.org/InStock", // Or other schema.org availability
    // },
  }

  return {
    title: title,
    description: description,
    keywords: keywords,
    openGraph: {
      title: title,
      description: description,
      url: `${siteUrl}/comparison/${comparisonSlug}`,
      siteName: siteName,
      images: comparison?.imageUrl
        ? [{ url: comparison.imageUrl, width: 1200, height: 630, alt: title }]
        : defaultOgImage
          ? [defaultOgImage]
          : [],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      site: twitterHandle,
      creator: twitterHandle,
      title: title,
      description: description,
      images: comparison?.imageUrl
        ? [{ url: comparison.imageUrl, width: 1200, height: 630, alt: title }]
        : defaultOgImage
          ? [defaultOgImage]
          : [],
    },
    alternates: {
      canonical: `${siteUrl}/comparison/${comparisonSlug}`,
    },
    other: {
      'application/ld+json': JSON.stringify(structuredData).replace(
        /</g,
        '\\u003c'
      ),
    },
  }
}

export default async function ComparisonPage({
  params,
}: {
  params: { comparisonSlug: string }
}) {
  return <ComparisonClientPage params={params} />
}
