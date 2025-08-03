import type { Metadata } from 'next'
import { client } from '@/lib/sanity'
import { SEO_SETTINGS_QUERY } from '@/lib/queries'
import type { SEOSettings } from '@/types/sanity'
import HomePageContent from './HomeClient' // Import the new client component

// Generate dynamic metadata for the homepage
export async function generateMetadata(): Promise<Metadata> {
  const seoSettings: SEOSettings | null = await client.fetch(SEO_SETTINGS_QUERY)

  const siteName = seoSettings?.siteName || 'CompareHub'
  const siteUrl = seoSettings?.siteUrl || 'https://comparehub.com'
  const twitterHandle = seoSettings?.twitterHandle || '@comparehub'
  const defaultKeywords = seoSettings?.defaultKeywords || []
  const ogImage = seoSettings?.ogImage
    ? { url: seoSettings.ogImage, width: 1200, height: 630, alt: siteName }
    : undefined

  // Homepage specific SEO defined in code, as requested
  const homepageTitle = 'TEST'
  const homepageDescription =
    'Find the best products with detailed comparisons and unbiased reviews. Make informed buying decisions across electronics, home goods, and more.'
  const homepageKeywords = [
    'product comparison',
    'reviews',
    'best products',
    'buy guide',
    'compare',
    'electronics',
    'home',
    'fitness',
  ]

  // JSON-LD Structured Data for the homepage
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    description: homepageDescription,
    url: siteUrl,
    // You can add more properties like potentialAction for search if applicable
    // potentialAction: {
    //   "@type": "SearchAction",
    //   target: `${siteUrl}/search?q={search_term_string}`,
    //   "query-input": "required name=search_term_string"
    // }
  }

  return {
    title: homepageTitle,
    description: homepageDescription,
    keywords: homepageKeywords,
    openGraph: {
      title: homepageTitle,
      description: homepageDescription,
      url: siteUrl,
      siteName: siteName,
      images: ogImage ? [ogImage] : [],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      site: twitterHandle,
      creator: twitterHandle,
      title: homepageTitle,
      description: homepageDescription,
      images: ogImage ? [ogImage] : [],
    },
    // Add JSON-LD directly to the head
    alternates: {
      canonical: siteUrl,
    },
    // This is how you add JSON-LD using the metadata API
    // Note: This is for simple JSON-LD. For more complex scenarios,
    // you might still use a <script> tag with dangerouslySetInnerHTML in the component.
    // However, for WebSite schema, this is often sufficient.
    // For more complex JSON-LD, you can still use a <script> tag in HomePageContent.tsx
    // with dangerouslySetInnerHTML, but ensure it's sanitized [^3].
    // For this example, we'll include it here as it's a simple WebSite schema.
    other: {
      'application/ld+json': JSON.stringify(structuredData).replace(
        /</g,
        '\\u003c'
      ),
    },
  }
}

export default function HomePage() {
  // This is now a Server Component that renders the client component
  return <HomePageContent />
}
