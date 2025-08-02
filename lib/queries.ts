// GROQ queries for fetching data from Sanity

export const CATEGORIES_QUERY = `
  *[_type == "category" && isActive == true] | order(order asc) {
    _id,
    name,
    slug,
    description,
    icon,
    featuredImage,
    color,
    "productCount": count(*[_type == "productComparison" && references(^._id) && isPublished == true])
  }
`

export const CATEGORY_BY_SLUG_QUERY = `
  *[_type == "category" && slug.current == $slug && isActive == true][0] {
    _id,
    name,
    slug,
    description,
    icon,
    featuredImage,
    color,
    seo
  }
`

export const COMPARISONS_BY_CATEGORY_QUERY = `
  *[_type == "productComparison" && category->slug.current == $categorySlug && isPublished == true] | order(lastUpdated desc) {
    _id,
    title,
    slug,
    description,
    image,
    imageUrl,
    rating,
    priceRange,
    productCount,
    category->{name, slug},
    lastUpdated
  }
`

export const COMPARISON_BY_SLUG_QUERY = `
  *[_type == "productComparison" && slug.current == $slug && isPublished == true][0] {
    _id,
    title,
    slug,
    description,
    image,
    imageUrl,
    rating,
    priceRange,
    productCount,
    products[]{
      _key,
      name,
      brand,
      image,
      imageUrl,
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
    lastUpdated,
    category->{name, slug},
    seo
  }
`

export const FEATURED_COMPARISONS_QUERY = `
  *[_type == "productComparison" && isFeatured == true && isPublished == true] | order(lastUpdated desc) [0...8] {
    _id,
    title,
    slug,
    description,
    image,
    imageUrl,
    rating,
    priceRange,
    productCount,
    category->{name, slug},
    lastUpdated
  }
`

export const RECENT_COMPARISONS_QUERY = `
  *[_type == "productComparison" && isPublished == true] | order(lastUpdated desc) [0...12] {
    _id,
    title,
    slug,
    description,
    image,
    imageUrl,
    rating,
    priceRange,
    productCount,
    category->{name, slug},
    lastUpdated
  }
`

export const SEO_SETTINGS_QUERY = `
  *[_type == "seoSettings"][0] {
    siteName,
    siteUrl,
    defaultMetaTitle,
    defaultMetaDescription,
    defaultKeywords,
    ogImage,
    twitterHandle
  }
`

export const SITE_SETTINGS_QUERY = `
  *[_type == "siteSettings"][0] {
    logo,
    primaryColor,
    headerMessage,
    footer,
    affiliateDisclaimer
  }
`
