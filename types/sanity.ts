import type { Image as SanityImage } from 'sanity'

export interface SanitySlug {
  current: string
  _type: 'slug'
}

export interface SanityReference {
  _ref: string
  _type: 'reference'
}

export interface SEO {
  metaTitle?: string
  metaDescription?: string
  keywords?: string[]
}

export interface Category {
  _id: string
  _createdAt: string
  name: string
  slug: SanitySlug
  description: string
  icon?: string
  featuredImage?: SanityImage
  color?: { hex: string }
  order: number
  isActive: boolean
  productCount?: number
  seo?: SEO
  _updatedAt: string // Added
}

export interface ProductType {
  _id: string
  _createdAt: string
  name: string
  slug: SanitySlug
  description: string
  icon?: string
  featuredImage?: SanityImage
  order: number
  isActive: boolean
  comparisonCount?: number // Count of comparisons for this product type
  seo?: SEO
  _updatedAt: string // Added
}

export interface Product {
  _id: string
  _createdAt: string
  name: string
  slug: SanitySlug
  brand: string
  model?: string
  image?: SanityImage
  imageUrl?: string
  price: string
  originalPrice?: string
  rating: number
  reviewCount: number
  pros?: string[]
  cons?: string[]
  features?: {
    specs: Array<{
      _key: string
      key: string
      value: string
    }>
  }
  description?: string
  affiliateLink?: string
  affiliateLinks?: Array<{
    _key: string
    retailer: string
    url: string
    price?: string
    isPrimary?: boolean
  }>
  categories?: SanityReference[]
  availability: 'instock' | 'limited' | 'outofstock' | 'discontinued'
}

export interface ProductComparison {
  _id: string
  _createdAt: string
  title: string
  slug: SanitySlug
  category: SanityReference
  productType: SanityReference
  description: string
  image?: SanityImage
  imageUrl?: string
  rating: number
  priceRange: string
  productCount: number
  products: Array<{
    _key: string
    name: string
    brand?: string
    image?: SanityImage
    imageUrl?: string
    price: string
    rating?: number
    pros?: string[]
    cons?: string[]
    features?: any
    affiliateLink?: string
    isTopPick?: boolean
    isBudgetPick?: boolean
    isPremiumPick?: boolean
  }>
  summary?: string
  lastUpdated: string
  isPublished: boolean
  isFeatured: boolean
  seo?: SEO
  _updatedAt: string // Added
}

export interface ComparisonDetail extends ProductComparison {
  products: Product[]
  summary?: string
  seo?: SEO
}

export interface SEOSettings {
  _id: string
  _createdAt: string
  siteName: string
  siteUrl: string // As per your provided type
  defaultMetaTitle: string
  defaultMetaDescription: string
  defaultKeywords: string[]
  ogImage: string // As per your provided type (URL string)
  twitterHandle?: string
  googleAnalyticsId?: string
}

export interface SiteSettings {
  _id: string
  _createdAt: string
  logo?: SanityImage
  favicon?: SanityImage
  primaryColor?: { hex: string }
  headerMessage?: {
    isActive: boolean
    message?: string
    linkText?: string
    linkUrl?: string
  }
  footer?: {
    companyName: string
    description?: string
    copyrightText: string
  }
  affiliateDisclaimer?: string
}

export interface JsonImport {
  _id: string
  _createdAt: string
  title: string
  jsonData: string
  importStatus:
    | 'pending'
    | 'processing'
    | 'completed'
    | 'completedWithErrors'
    | 'failed'
  importResults?: {
    categoryCreated?: string
    productTypeCreated?: string
    productsCreated?: string[]
    comparisonsCreated?: string[]
    errors?: string[]
  }
}
