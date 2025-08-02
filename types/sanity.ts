import type { SanityImageSource } from "@sanity/image-url/lib/types/types"

export interface Slug {
  _type: "slug"
  current: string
}

export interface SEO {
  metaTitle?: string
  metaDescription?: string
  keywords?: string[]
}

export interface Category {
  _id: string
  name: string
  slug: Slug
  description: string
  icon?: string
  featuredImage?: SanityImageSource
  color?: string
  productCount: number
  seo?: SEO
}

export interface ProductComparison {
  _id: string
  title: string
  slug: Slug
  description: string
  image?: SanityImageSource
  imageUrl?: string
  rating?: number
  priceRange: string
  productCount?: number
  category?: {
    name: string
    slug: Slug
  }
  lastUpdated: string
}

export interface Product {
  _key: string
  name: string
  brand?: string
  image?: SanityImageSource
  imageUrl?: string
  price: string
  rating?: number
  pros?: string[]
  cons?: string[]
  features?: Record<string, string>
  affiliateLink?: string
  isTopPick?: boolean
  isBudgetPick?: boolean
  isPremiumPick?: boolean
}

export interface ComparisonDetail extends ProductComparison {
  products: Product[]
  summary?: string
  seo?: SEO
}

export interface SEOSettings {
  siteName?: string
  siteUrl?: string
  defaultMetaTitle?: string
  defaultMetaDescription?: string
  defaultKeywords?: string[]
  ogImage?: string
  twitterHandle?: string
}

export interface SiteSettings {
  logo?: SanityImageSource
  primaryColor?: string
  headerMessage?: string
  footer?: string
  affiliateDisclaimer?: string
}
