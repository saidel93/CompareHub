'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Star, Check, X, ExternalLink, Award } from 'lucide-react'
import { client, getImageUrl } from '@/lib/sanity' // Import getImageUrl
import { COMPARISON_BY_SLUG_QUERY, SEO_SETTINGS_QUERY } from '@/lib/queries'
import type { ComparisonDetail, SEOSettings } from '@/types/sanity'

export default function ComparisonClientPage() {
  const params = useParams()
  const comparisonSlug = params.comparisonSlug as string
  const [comparison, setComparison] = useState<ComparisonDetail | null>(null)
  const [seoSettings, setSeoSettings] = useState<SEOSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Fetching comparison data for:', comparisonSlug)
        const [comparisonData, seoData] = await Promise.all([
          client.fetch<ComparisonDetail>(COMPARISON_BY_SLUG_QUERY, {
            slug: comparisonSlug,
          }),
          client.fetch<SEOSettings>(SEO_SETTINGS_QUERY),
        ])
        console.log('Comparison data:', comparisonData)
        setComparison(comparisonData)
        setSeoSettings(seoData)
      } catch (error) {
        console.error('Error fetching comparison data:', error)
        setError(error instanceof Error ? error.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }
    if (comparisonSlug) {
      fetchData()
    }
  }, [comparisonSlug])

  // Helper function to safely render features
  const renderFeatures = (features: any) => {
    if (!features) return null
    // If features is an array of objects with key/value
    if (Array.isArray(features)) {
      return features.slice(0, 3).map((feature, idx) => {
        if (typeof feature === 'object' && feature.key && feature.value) {
          return (
            <div key={idx} className="text-sm text-gray-600">
              <span className="font-medium">{feature.key}:</span>{' '}
              {feature.value}
            </div>
          )
        }
        // If it's just a string
        if (typeof feature === 'string') {
          return (
            <div key={idx} className="text-sm text-gray-600">
              {feature}
            </div>
          )
        }
        return null
      })
    }
    // If features is an object (e.g., { specs: [...] })
    if (
      typeof features === 'object' &&
      features.specs &&
      Array.isArray(features.specs)
    ) {
      return features.specs.slice(0, 3).map((spec: any, idx: number) => {
        if (typeof spec === 'object' && spec.key && spec.value) {
          return (
            <div key={idx} className="text-sm text-gray-600">
              <span className="font-medium">{spec.key}:</span> {spec.value}
            </div>
          )
        }
        return null
      })
    }
    // If features is a string
    if (typeof features === 'string') {
      return <div className="text-sm text-gray-600">{features}</div>
    }
    return null
  }

  // Helper function to safely render arrays
  const renderArray = (items: any[], type: 'pros' | 'cons') => {
    if (!Array.isArray(items) || items.length === 0) return null
    const iconColor = type === 'pros' ? 'text-green-500' : 'text-red-500'
    const bulletColor = type === 'pros' ? 'text-green-500' : 'text-red-500'
    return (
      <div>
        <h4 className="flex items-center mb-3 font-semibold text-gray-900">
          {type === 'pros' ? (
            <Check className={`h-4 w-4 ${iconColor} mr-2`} />
          ) : (
            <X className={`h-4 w-4 ${iconColor} mr-2`} />
          )}
          {type === 'pros' ? 'Pros' : 'Cons'}
        </h4>
        <ul className="space-y-1">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start text-sm text-gray-600">
              <span className={`${bulletColor} mr-2`}>•</span>
              {typeof item === 'string' ? item : String(item)}
            </li>
          ))}
        </ul>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-32 h-32 mx-auto mb-4 border-b-2 rounded-full animate-spin border-slate-600"></div>
          <p className="text-gray-600">Loading comparison...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="mb-4 text-2xl font-bold text-gray-900">
            Error Loading Comparison
          </h1>
          <p className="mb-4 text-gray-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 font-medium text-white transition-colors duration-200 rounded-lg bg-slate-600 hover:bg-slate-700"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  if (!comparison) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="mb-4 text-2xl font-bold text-gray-900">
            Comparison Not Found
          </h1>
          <p className="text-gray-600">
            The comparison you're looking for doesn't exist.
          </p>
        </div>
      </div>
    )
  }

  const topPick = comparison.products?.find((product) => product.isTopPick)

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* Header Section */}
        <section className="bg-white border-b border-gray-200">
          <div className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-8 text-center">
                {comparison.category && (
                  <span className="inline-block px-3 py-1 mb-4 text-sm font-medium rounded-full bg-slate-100 text-slate-600">
                    {comparison.category.name}
                  </span>
                )}
                <h1 className="mb-4 text-3xl font-bold text-gray-900 font-heading md:text-4xl">
                  {comparison.title}
                </h1>
                <p className="max-w-3xl mx-auto mb-6 text-lg text-gray-600">
                  {comparison.description}
                </p>
                <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                  <span>
                    Last Updated:{' '}
                    {new Date(
                      comparison._updatedAt || comparison._createdAt
                    ).toLocaleDateString()}
                  </span>
                  <span>•</span>
                  <span>
                    {comparison.products?.length || 0} Products Compared
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
        {/* Top Pick Banner */}
        {topPick && (
          <section className="py-8 text-white bg-gradient-to-r from-slate-600 to-slate-700">
            <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-wrap items-center justify-between gap-4"
              >
                <div className="flex items-center space-x-4">
                  <Award className="w-8 h-8 text-yellow-400" />
                  <div>
                    <h3 className="text-xl font-bold">Editor's Choice</h3>
                    <p className="text-slate-200">
                      {topPick.name} - Best Overall Value
                    </p>
                  </div>
                </div>
                {topPick.affiliateLink && (
                  <a
                    href={topPick.affiliateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-6 py-3 space-x-2 font-medium transition-colors duration-200 bg-yellow-400 rounded-lg text-slate-900 hover:bg-yellow-300"
                  >
                    <span>Buy Now - {topPick.price}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </motion.div>
            </div>
          </section>
        )}
        {/* Comparison Table */}
        {comparison.products && comparison.products.length > 0 && (
          <section className="py-12">
            <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="overflow-hidden bg-white shadow-lg rounded-xl"
              >
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-sm font-medium tracking-wider text-left text-gray-500 uppercase">
                          Product
                        </th>
                        <th className="px-6 py-4 text-sm font-medium tracking-wider text-left text-gray-500 uppercase">
                          Price
                        </th>
                        <th className="px-6 py-4 text-sm font-medium tracking-wider text-left text-gray-500 uppercase">
                          Rating
                        </th>
                        <th className="px-6 py-4 text-sm font-medium tracking-wider text-left text-gray-500 uppercase">
                          Key Features
                        </th>
                        <th className="px-6 py-4 text-sm font-medium tracking-wider text-left text-gray-500 uppercase">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {comparison.products.map((product, index) => {
                        const imageUrl = getImageUrl(
                          product.image,
                          product.imageUrl,
                          64,
                          64
                        )
                        return (
                          <tr
                            key={product._key || index}
                            className={product.isTopPick ? 'bg-yellow-50' : ''}
                          >
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <img
                                  className="object-cover w-16 h-16 rounded-lg"
                                  src={imageUrl || '/placeholder.svg'}
                                  alt={product.name}
                                />
                                <div className="ml-4">
                                  <div className="flex items-center text-sm font-medium text-gray-900">
                                    {product.name}
                                    {product.isTopPick && (
                                      <Award className="w-4 h-4 ml-2 text-yellow-500" />
                                    )}
                                  </div>
                                  {product.brand && (
                                    <div className="text-sm text-gray-500">
                                      {product.brand}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-lg font-bold text-gray-900">
                                {product.price}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              {product.rating && (
                                <div className="flex items-center">
                                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                  <span className="ml-1 text-sm font-medium text-gray-900">
                                    {product.rating}
                                  </span>
                                </div>
                              )}
                            </td>
                            <td className="px-6 py-4">
                              <div className="space-y-1">
                                {renderFeatures(product.features)}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              {product.affiliateLink && (
                                <a
                                  href={product.affiliateLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center px-4 py-2 space-x-2 text-sm font-medium text-white transition-colors duration-200 rounded-lg bg-slate-600 hover:bg-slate-700"
                                >
                                  <span>Buy Now</span>
                                  <ExternalLink className="w-3 h-3" />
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
        )}
        {/* Detailed Analysis */}
        {comparison.products && comparison.products.length > 0 && (
          <section className="py-12 bg-white">
            <div className="max-w-4xl px-4 mx-auto sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <h2 className="mb-8 text-2xl font-bold text-center text-gray-900 font-heading">
                  Detailed Product Analysis
                </h2>
                <div className="space-y-12">
                  {comparison.products.map((product, index) => {
                    const imageUrl = getImageUrl(
                      product.image,
                      product.imageUrl,
                      128,
                      128
                    )
                    return (
                      <div
                        key={product._key || index}
                        className="pb-8 border-b border-gray-200 last:border-b-0"
                      >
                        <div className="flex items-start space-x-6">
                          <img
                            src={imageUrl || '/placeholder.svg'}
                            alt={product.name}
                            className="flex-shrink-0 object-cover w-32 h-32 rounded-lg"
                          />
                          <div className="flex-1">
                            <div className="flex items-center mb-4 space-x-3">
                              <h3 className="text-xl font-bold text-gray-900">
                                {product.name}
                              </h3>
                              {product.isTopPick && (
                                <span className="px-2 py-1 text-xs font-medium text-yellow-800 bg-yellow-100 rounded-full">
                                  Top Pick
                                </span>
                              )}
                              {product.isBudgetPick && (
                                <span className="px-2 py-1 text-xs font-medium text-green-800 bg-green-100 rounded-full">
                                  Best Value
                                </span>
                              )}
                            </div>
                            <div className="grid grid-cols-1 gap-6 mb-6 md:grid-cols-2">
                              {product.pros &&
                                product.pros.length > 0 &&
                                renderArray(product.pros, 'pros')}
                              {product.cons &&
                                product.cons.length > 0 &&
                                renderArray(product.cons, 'cons')}
                            </div>
                            {product.affiliateLink && (
                              <a
                                href={product.affiliateLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center px-6 py-3 space-x-2 font-medium text-white transition-colors duration-200 rounded-lg bg-slate-600 hover:bg-slate-700"
                              >
                                <span>
                                  Buy {product.name} - {product.price}
                                </span>
                                <ExternalLink className="w-4 h-4" />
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
                  <div className="p-6 mt-12 rounded-lg bg-slate-50">
                    <h3 className="mb-4 text-xl font-bold text-gray-900 font-heading">
                      Our Recommendation
                    </h3>
                    <p className="leading-relaxed text-gray-700">
                      {comparison.summary}
                    </p>
                  </div>
                )}
              </motion.div>
            </div>
          </section>
        )}
        {/* No Products Message */}
        {(!comparison.products || comparison.products.length === 0) && (
          <section className="py-20">
            <div className="max-w-4xl px-4 mx-auto text-center sm:px-6 lg:px-8">
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                No Products to Compare
              </h2>
              <p className="text-gray-600">
                This comparison doesn't have any products yet.
              </p>
            </div>
          </section>
        )}
      </div>
    </>
  )
}
