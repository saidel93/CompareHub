'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import ProductCard from '@/components/ProductCard'
import SEOHead from '@/components/SEOHead'
import {
  ArrowRight,
  LineChart,
  Award,
  Clock,
  Users,
  ShieldCheck,
} from 'lucide-react' // Added new icons
import { client } from '@/lib/sanity'
import {
  CATEGORY_BY_SLUG_QUERY,
  PRODUCT_TYPES_BY_CATEGORY_QUERY,
  COMPARISONS_BY_CATEGORY_QUERY,
  SEO_SETTINGS_QUERY,
} from '@/lib/queries'
import type {
  Category,
  ProductType,
  ProductComparison,
  SEOSettings,
} from '@/types/sanity'

export default function CategoryPage() {
  const params = useParams()
  const categorySlug = params.categorySlug as string
  const [category, setCategory] = useState<Category | null>(null)
  const [productTypes, setProductTypes] = useState<ProductType[]>([])
  const [comparisons, setComparisons] = useState<ProductComparison[]>([])
  const [seoSettings, setSeoSettings] = useState<SEOSettings | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoryData, productTypesData, comparisonsData, seoData] =
          await Promise.all([
            client.fetch<Category>(CATEGORY_BY_SLUG_QUERY, {
              slug: categorySlug,
            }),
            client.fetch<ProductType[]>(PRODUCT_TYPES_BY_CATEGORY_QUERY, {
              categorySlug,
            }),
            client.fetch<ProductComparison[]>(COMPARISONS_BY_CATEGORY_QUERY, {
              categorySlug,
            }),
            client.fetch<SEOSettings>(SEO_SETTINGS_QUERY),
          ])
        setCategory(categoryData)
        // Ensure productTypes is always an array, even if fetch returns null/undefined
        setProductTypes(productTypesData ?? [])
        setComparisons(comparisonsData)
        setSeoSettings(seoData)
      } catch (error) {
        console.error('Error fetching category data:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [categorySlug])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-slate-600"></div>
      </div>
    )
  }

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Category Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            The category you're looking for doesn't exist.
          </p>
        </div>
      </div>
    )
  }

  return (
    <>
      <SEOHead
        title={
          category.seo?.metaTitle ||
          `Best ${category.name} Products 2024 - Compare & Save | CompareHub`
        }
        description={
          category.seo?.metaDescription ||
          `${category.description}. Find the best deals and make informed decisions with our detailed product comparisons.`
        }
        keywords={
          (category.seo?.keywords || []).join(', ') ||
          `${category.name.toLowerCase()}, product comparison, reviews`
        }
        seoSettings={seoSettings}
      />
      <div className="min-h-screen bg-gray-50">
        {/* Category Header */}
        <section className="bg-gradient-to-br from-white to-gray-100 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              {/* Category Chip - MOVED TO TOP */}
              <div className="inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-800 shadow-sm ring-1 ring-inset ring-gray-200 mb-6">
                <span className="h-2 w-2 rounded-full bg-slate-600 mr-2" />
                Category: {category.name}
              </div>
              <h1 className="font-heading text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Best <span className="text-slate-600">{category.name}</span>{' '}
                Products
              </h1>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8 leading-relaxed">
                {category.description}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow-sm p-4 text-center flex flex-col items-center justify-center">
                <LineChart className="h-8 w-8 text-slate-600 mb-3" />
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {comparisons.length}
                </div>
                <p className="text-gray-600 text-sm">Active Comparisons</p>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-4 text-center flex flex-col items-center justify-center">
                <Award className="h-8 w-8 text-yellow-500 mb-3" />
                <div className="text-3xl font-bold text-gray-900 mb-1">4.6</div>
                <p className="text-gray-600 text-sm">Average Rating</p>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-4 text-center flex flex-col items-center justify-center">
                <Clock className="h-8 w-8 text-green-500 mb-3" />
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  Weekly
                </div>
                <p className="text-gray-600 text-sm">Updated</p>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-4 text-center flex flex-col items-center justify-center">
                <Users className="h-8 w-8 text-purple-500 mb-3" />
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  10K+
                </div>
                <p className="text-gray-600 text-sm">Users Helped</p>
              </div>
            </div>
          </div>
        </section>

        {/* All Comparisons Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {comparisons.length > 0 ? (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-center mb-12"
                >
                  <h2 className="font-heading text-3xl font-bold text-gray-900 mb-4">
                    All {category.name} Comparisons
                  </h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Browse all product comparisons in the {category.name}{' '}
                    category
                  </p>
                </motion.div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {comparisons.map((product, index) => (
                    <ProductCard
                      key={product._id}
                      product={product}
                      index={index}
                    />
                  ))}
                </div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center py-16"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  No Comparisons Yet
                </h3>
                <p className="text-gray-600 max-w-md mx-auto mb-6">
                  We're working on adding more product comparisons to this
                  category. Check back soon!
                </p>
              </motion.div>
            )}
          </div>
        </section>

        {/* Why Compare Section */}
        <section className="py-16 bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
              Why Compare{' '}
              <span className="text-slate-600">{category.name}</span> Products?
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                  Making the right choice in {category.name.toLowerCase()} can
                  be overwhelming with so many options available. Our detailed
                  comparisons help you understand the key differences between
                  products, compare features side-by-side, and find the best
                  value for your needs and budget.
                </p>
                <h3 className="font-heading text-2xl font-bold text-gray-900 mb-4">
                  Our Comparison Process
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-slate-600 mr-2 mt-1 shrink-0" />
                    Extensive research and hands-on testing
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-slate-600 mr-2 mt-1 shrink-0" />
                    Real user reviews and expert opinions
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-slate-600 mr-2 mt-1 shrink-0" />
                    Price comparison across multiple retailers
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-slate-600 mr-2 mt-1 shrink-0" />
                    Regular updates to reflect market changes
                  </li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-lg p-8 shadow-inner">
                <h3 className="font-heading text-2xl font-bold text-gray-900 mb-6">
                  What Makes Us Different
                </h3>
                <ul className="space-y-5 text-gray-700">
                  <li className="flex items-center">
                    <ShieldCheck className="h-6 w-6 text-slate-600 mr-3 shrink-0" />
                    Unbiased recommendations based on value
                  </li>
                  <li className="flex items-center">
                    <LineChart className="h-6 w-6 text-slate-600 mr-3 shrink-0" />
                    Data-driven analysis and comparisons
                  </li>
                  <li className="flex items-center">
                    <Users className="h-6 w-6 text-slate-600 mr-3 shrink-0" />
                    Community feedback and real experiences
                  </li>
                  <li className="flex items-center">
                    <Clock className="h-6 w-6 text-slate-600 mr-3 shrink-0" />
                    Weekly updates with latest products
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
