'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import ProductCard from '@/components/ProductCard'
import SEOHead from '@/components/SEOHead'
import { client } from '@/lib/sanity'
import {
  COMPARISONS_BY_PRODUCT_TYPE_QUERY,
  SEO_SETTINGS_QUERY,
} from '@/lib/queries'
import type { ProductComparison, SEOSettings } from '@/types/sanity'

export default function ProductTypePage() {
  const params = useParams()
  const productTypeSlug = params.productTypeSlug as string
  const [comparisons, setComparisons] = useState<ProductComparison[]>([])
  const [seoSettings, setSeoSettings] = useState<SEOSettings | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [comparisonsData, seoData] = await Promise.all([
          client.fetch<ProductComparison[]>(COMPARISONS_BY_PRODUCT_TYPE_QUERY, {
            productTypeSlug,
          }),
          client.fetch<SEOSettings>(SEO_SETTINGS_QUERY),
        ])
        setComparisons(comparisonsData)
        setSeoSettings(seoData)
      } catch (error) {
        console.error('Error fetching product type data:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [productTypeSlug])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-slate-600"></div>
      </div>
    )
  }

  const productTypeName = comparisons[0]?.productType?.name || 'Products'
  const categoryName = comparisons[0]?.category?.name || ''

  return (
    <>
      <SEOHead
        title={`Best ${productTypeName} 2024 - Compare & Save | CompareHub`}
        description={`Compare the best ${productTypeName.toLowerCase()} products. Find detailed reviews, ratings, and the best deals.`}
        keywords={`${productTypeName.toLowerCase()}, ${categoryName.toLowerCase()}, product comparison, reviews`}
        seoSettings={seoSettings}
      />

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <section className="bg-gradient-to-br from-white to-gray-100 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <nav className="mb-6">
                <span className="text-slate-600">{categoryName}</span>
                <span className="mx-2 text-gray-400">›</span>
                <span className="text-gray-900 font-medium">
                  {productTypeName}
                </span>
              </nav>
              <h1 className="font-heading text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Best <span className="text-slate-600">{productTypeName}</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8 leading-relaxed">
                Compare the best {productTypeName.toLowerCase()} products with
                detailed reviews, ratings, and expert recommendations.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {comparisons.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {comparisons.map((product, index) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    index={index}
                  />
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center py-16"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  No Comparisons Found
                </h3>
                <p className="text-gray-600 max-w-md mx-auto mb-6">
                  We're working on adding {productTypeName.toLowerCase()}{' '}
                  comparisons. Check back soon!
                </p>
              </motion.div>
            )}
          </div>
        </section>
      </div>
    </>
  )
}
