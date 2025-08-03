import { groq } from 'next-sanity'

export const CATEGORIES_QUERY = groq`
  *[_type == "category" && isActive == true] | order(order asc) {
    _id,
    name,
    slug,
    description,
    icon,
    "featuredImage": featuredImage.asset->url, // Ensure URL is fetched
    color,
    "productCount": count(*[_type == "productComparison" && references(^._id) && isPublished == true]),
    _createdAt,
    _updatedAt
  }
`

export const CATEGORY_BY_SLUG_QUERY = groq`
  *[_type == "category" && slug.current == $slug && isActive == true][0] {
    _id,
    name,
    slug,
    description,
    icon,
    "featuredImage": featuredImage.asset->url, // Ensure URL is fetched
    color,
    seo,
    _createdAt,
    _updatedAt
  }
`

// ADDED: Query for Product Types by Category
export const PRODUCT_TYPES_BY_CATEGORY_QUERY = groq`
  *[_type == "productType" && category->slug.current == $categorySlug && isActive == true] | order(order asc) {
    _id,
    name,
    slug,
    description,
    icon,
    "featuredImage": featuredImage.asset->url, // Ensure URL is fetched
    "comparisonCount": count(*[_type == "productComparison" && references(^._id) && isPublished == true]),
    _createdAt,
    _updatedAt
  }
`

export const COMPARISONS_BY_CATEGORY_QUERY = groq`
  *[_type == "productComparison" && category->slug.current == $categorySlug && isPublished == true] | order(_updatedAt desc) {
    _id,
    title,
    slug,
    description,
    "imageUrl": image.asset->url, // Ensure URL is fetched
    rating,
    priceRange,
    productCount,
    category->{name, slug},
    _createdAt,
    _updatedAt
  }
`

export const COMPARISON_BY_SLUG_QUERY = groq`
  *[_type == "productComparison" && slug.current == $slug && isPublished == true][0] {
    _id,
    title,
    slug,
    description,
    "imageUrl": image.asset->url, // Ensure URL is fetched
    rating,
    priceRange,
    productCount,
    products[]{
      _key,
      name,
      brand,
      "imageUrl": image.asset->url, // Ensure URL is fetched
      price,
      rating,
      pros,
      cons,
      features,
      affiliateLink,
      isTopPick,
      isBudgetPick,
      isPremiumPick
    },
    summary,
    _createdAt,
    _updatedAt,
    category->{name, slug},
    seo
  }
`

// ADDED: Query for Comparisons by Product Type
export const COMPARISONS_BY_PRODUCT_TYPE_QUERY = groq`
  *[_type == "productComparison" && productType->slug.current == $productTypeSlug && isPublished == true] | order(_updatedAt desc) {
    _id,
    title,
    slug,
    description,
    "imageUrl": image.asset->url, // Ensure URL is fetched
    rating,
    priceRange,
    productCount,
    category->{name, slug},
    productType->{name, slug},
    _createdAt,
    _updatedAt
  }
`

export const FEATURED_COMPARISONS_QUERY = groq`
  *[_type == "productComparison" && isFeatured == true && isPublished == true] | order(_updatedAt desc) [0...8] {
    _id,
    title,
    slug,
    description,
    "imageUrl": image.asset->url, // Ensure URL is fetched
    rating,
    priceRange,
    productCount,
    category->{name, slug},
    _createdAt,
    _updatedAt
  }
`

export const RECENT_COMPARISONS_QUERY = groq`
  *[_type == "productComparison" && isPublished == true] | order(_updatedAt desc) [0...12] {
    _id,
    title,
    slug,
    description,
    "imageUrl": image.asset->url, // Ensure URL is fetched
    rating,
    priceRange,
    productCount,
    category->{name, slug},
    _createdAt,
    _updatedAt
  }
`

export const SEO_SETTINGS_QUERY = groq`
  *[_type == "seoSettings"][0] {
    siteName,
    siteUrl,
    defaultMetaTitle,
    defaultMetaDescription,
    defaultKeywords,
    "ogImage": ogImage.asset->url, // Fetch URL directly to match SEOSettings type
    twitterHandle
  }
`

export const SITE_SETTINGS_QUERY = groq`
  *[_type == "siteSettings"][0] {
    logo,
    primaryColor,
    headerMessage,
    footer,
    affiliateDisclaimer
  }
`
