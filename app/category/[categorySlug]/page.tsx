import type { Metadata } from 'next'
import { client } from '@/lib/sanity'
import { CATEGORY_BY_SLUG_QUERY, SEO_SETTINGS_QUERY } from '@/lib/queries'
import type { Category, SEOSettings } from '@/types/sanity'
import CategoryClientPage from './categoryClientPage'

// Generate dynamic metadata for category pages
export async function generateMetadata({
  params,
}: {
  params: { categorySlug: string }
}): Promise<Metadata> {
  const categorySlug = params.categorySlug
  const category: Category | null = await client.fetch(CATEGORY_BY_SLUG_QUERY, {
    slug: categorySlug,
  })
  const seoSettings: SEOSettings | null = await client.fetch(SEO_SETTINGS_QUERY)

  const siteName = seoSettings?.siteName || 'CompareHub'
  const siteUrl = seoSettings?.siteUrl || 'https://comparehub.com'
  const twitterHandle = seoSettings?.twitterHandle || '@comparehub'
  const defaultKeywords = seoSettings?.defaultKeywords || []
  const defaultOgImage = seoSettings?.ogImage
    ? { url: seoSettings.ogImage, width: 1200, height: 630, alt: siteName }
    : undefined

  const title =
    category?.seo?.metaTitle ||
    `Best ${category?.name || 'Products'} 2024 - Compare & Save | ${siteName}`
  const description =
    category?.seo?.metaDescription ||
    `${category?.description || 'Find the best deals and make informed decisions with our detailed product comparisons.'}`
  const keywords =
    (category?.seo?.keywords || []).join(', ') ||
    `${category?.name?.toLowerCase() || ''}, product comparison, reviews, ${defaultKeywords.join(', ')}`

  return {
    title: title,
    description: description,
    keywords: keywords,
    openGraph: {
      title: title,
      description: description,
      url: `${siteUrl}/category/${categorySlug}`,
      siteName: siteName,
      images: defaultOgImage ? [defaultOgImage] : [],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      site: twitterHandle,
      creator: twitterHandle,
      title: title,
      description: description,
      images: defaultOgImage ? [defaultOgImage] : [],
    },
  }
}

export default async function CategoryPage({
  params,
}: {
  params: { categorySlug: string }
}) {
  return <CategoryClientPage params={params} />
}
