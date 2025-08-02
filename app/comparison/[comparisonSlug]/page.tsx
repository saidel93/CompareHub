"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { motion } from "framer-motion"
import { Star, Check, X, ExternalLink, Award } from "lucide-react"
import SEOHead from "@/components/SEOHead"
import { client } from "@/lib/sanity"
import { getImageUrl } from "@/lib/sanity"
import { COMPARISON_BY_SLUG_QUERY, SEO_SETTINGS_QUERY } from "@/lib/queries"
import type { ComparisonDetail, SEOSettings } from "@/types/sanity"

export default function ComparisonPage() {
  const params = useParams()
  const comparisonSlug = params.comparisonSlug as string
  const [comparison, setComparison] = useState<ComparisonDetail | null>(null)
  const [seoSettings, setSeoSettings] = useState<SEOSettings | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [comparisonData, seoData] = await Promise.all([
          client.fetch<ComparisonDetail>(COMPARISON_BY_SLUG_QUERY, { slug: comparisonSlug }),
          client.fetch<SEOSettings>(SEO_SETTINGS_QUERY),
        ])

        setComparison(comparisonData)
        setSeoSettings(seoData)
      } catch (error) {
        console.error("Error fetching comparison data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [comparisonSlug])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-slate-600"></div>
      </div>
    )
  }

  if (!comparison) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Comparison Not Found</h1>
          <p className="text-gray-600">The comparison you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  const topPick = comparison.products.find((product) => product.isTopPick)

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: comparison.title,
    description: comparison.description,
    category: comparison.category?.name,
    review: {
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: topPick?.rating || 4.5,
        bestRating: 5,
      },
      author: {
        "@type": "Organization",
        name: seoSettings?.siteName || "CompareHub",
      },
    },
  }

  return (
    <>
      <SEOHead
        title={comparison.seo?.metaTitle || comparison.title}
        description={comparison.seo?.metaDescription || comparison.description}
        keywords={
          (comparison.seo?.keywords || []).join(", ") ||
          `${comparison.category?.name?.toLowerCase()}, product comparison, reviews, buying guide, best products`
        }
        canonicalUrl={`${seoSettings?.siteUrl || "https://comparehub.com"}/comparison/${comparisonSlug}`}
        structuredData={structuredData}
        seoSettings={seoSettings}
      />

      <div className="min-h-screen bg-gray-50">
        {/* Header Section */}
        <section className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="text-center mb-8">
                {comparison.category && (
                  <span className="inline-block bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm font-medium mb-4">
                    {comparison.category.name}
                  </span>
                )}
                <h1 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">{comparison.title}</h1>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-6">{comparison.description}</p>
                <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                  <span>Last Updated: {new Date(comparison.lastUpdated).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>{comparison.products.length} Products Compared</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Top Pick Banner */}
        {topPick && (
          <section className="bg-gradient-to-r from-slate-600 to-slate-700 text-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-center justify-between flex-wrap gap-4"
              >
                <div className="flex items-center space-x-4">
                  <Award className="h-8 w-8 text-yellow-400" />
                  <div>
                    <h3 className="text-xl font-bold">Editor's Choice</h3>
                    <p className="text-slate-200">{topPick.name} - Best Overall Value</p>
                  </div>
                </div>
                {topPick.affiliateLink && (
                  <a
                    href={topPick.affiliateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-yellow-400 text-slate-900 px-6 py-3 rounded-lg font-medium hover:bg-yellow-300 transition-colors duration-200 flex items-center space-x-2"
                  >
                    <span>Buy Now - {topPick.price}</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </motion.div>
            </div>
          </section>
        )}

        {/* Comparison Table */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                        Product
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                        Price
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                        Rating
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                        Key Features
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {comparison.products.map((product, index) => {
                      const imageUrl = getImageUrl(product.image, product.imageUrl, 64, 64)

                      return (
                        <tr key={product._key || index} className={product.isTopPick ? "bg-yellow-50" : ""}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <img
                                className="h-16 w-16 rounded-lg object-cover"
                                src={imageUrl || "/placeholder.svg"}
                                alt={product.name}
                              />
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900 flex items-center">
                                  {product.name}
                                  {product.isTopPick && <Award className="h-4 w-4 text-yellow-500 ml-2" />}
                                </div>
                                {product.brand && <div className="text-sm text-gray-500">{product.brand}</div>}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-lg font-bold text-gray-900">{product.price}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {product.rating && (
                              <div className="flex items-center">
                                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                <span className="ml-1 text-sm font-medium text-gray-900">{product.rating}</span>
                              </div>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <div className="space-y-1">
                              {product.features &&
                                Object.entries(product.features)
                                  .slice(0, 3)
                                  .map(([key, value]) => (
                                    <div key={key} className="text-sm text-gray-600">
                                      <span className="font-medium">{key}:</span> {value}
                                    </div>
                                  ))}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {product.affiliateLink && (
                              <a
                                href={product.affiliateLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors duration-200 flex items-center space-x-2"
                              >
                                <span>Buy Now</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            )}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Detailed Analysis */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h2 className="font-heading text-2xl font-bold text-gray-900 mb-8 text-center">
                Detailed Product Analysis
              </h2>

              <div className="space-y-12">
                {comparison.products.map((product, index) => {
                  const imageUrl = getImageUrl(product.image, product.imageUrl, 128, 128)

                  return (
                    <div key={product._key || index} className="border-b border-gray-200 pb-8 last:border-b-0">
                      <div className="flex items-start space-x-6">
                        <img
                          src={imageUrl || "/placeholder.svg"}
                          alt={product.name}
                          className="w-32 h-32 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-4">
                            <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
                            {product.isTopPick && (
                              <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                                Top Pick
                              </span>
                            )}
                            {product.isBudgetPick && (
                              <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                                Best Value
                              </span>
                            )}
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            {product.pros && product.pros.length > 0 && (
                              <div>
                                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                                  <Check className="h-4 w-4 text-green-500 mr-2" />
                                  Pros
                                </h4>
                                <ul className="space-y-1">
                                  {product.pros.map((pro, idx) => (
                                    <li key={idx} className="text-sm text-gray-600 flex items-start">
                                      <span className="text-green-500 mr-2">•</span>
                                      {pro}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {product.cons && product.cons.length > 0 && (
                              <div>
                                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                                  <X className="h-4 w-4 text-red-500 mr-2" />
                                  Cons
                                </h4>
                                <ul className="space-y-1">
                                  {product.cons.map((con, idx) => (
                                    <li key={idx} className="text-sm text-gray-600 flex items-start">
                                      <span className="text-red-500 mr-2">•</span>
                                      {con}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>

                          {product.affiliateLink && (
                            <a
                              href={product.affiliateLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center space-x-2 bg-slate-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-700 transition-colors duration-200"
                            >
                              <span>
                                Buy {product.name} - {product.price}
                              </span>
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Summary Section */}
              {comparison.summary && (
                <div className="mt-12 p-6 bg-slate-50 rounded-lg">
                  <h3 className="font-heading text-xl font-bold text-gray-900 mb-4">Our Recommendation</h3>
                  <p className="text-gray-700 leading-relaxed">{comparison.summary}</p>
                </div>
              )}
            </motion.div>
          </div>
        </section>
      </div>
    </>
  )
}
