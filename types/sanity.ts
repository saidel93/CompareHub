// Keep your existing types exactly the same - just updated date fields
export interface Category {
  _id: string
  name: string
  slug: {
    current: string
  }
  description: string
  icon?: string
  featuredImage?: any
  color?: any
  productCount?: number
  seo?: {
    metaTitle?: string
    metaDescription?: string
    keywords?: string[]
  }
}

// This is the ProductType interface that needs to be present
export interface ProductType {
  _id: string
  name: string
  slug: {
    current: string
  }
  description: string
  icon?: string
  featuredImage?: any
  comparisonCount?: number // Count of comparisons for this product type
  seo?: {
    metaTitle?: string
    metaDescription?: string
    keywords?: string[]
  }
}

export interface ProductComparison {
  _id: string
  title: string
  slug: {
    current: string
  }
  description: string
  image?: any
  imageUrl?: string
  rating?: number
  priceRange: string
  productCount?: number
  category?: {
    name: string
    slug: {
      current: string
    }
  }
  productType?: {
    // Ensure this reference is correctly typed
    name: string
    slug: {
      current: string
    }
  }
  _createdAt: string
  _updatedAt: string
}

export interface ComparisonDetail extends ProductComparison {
  products: Product[]
  summary?: string
  seo?: {
    metaTitle?: string
    metaDescription?: string
    keywords?: string[]
  }
}

export interface Product {
  _key?: string
  name: string
  brand?: string
  image?: any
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
}

export interface SEOSettings {
  siteName: string
  siteUrl: string
  defaultMetaTitle: string
  defaultMetaDescription: string
  defaultKeywords: string[]
  ogImage: string
  twitterHandle?: string
}
