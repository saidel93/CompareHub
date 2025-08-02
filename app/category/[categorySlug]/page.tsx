"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { motion } from "framer-motion"
import ProductCard from "@/components/ProductCard"
import SEOHead from "@/components/SEOHead"
import { TrendingUp, Award, Clock, Users } from "lucide-react"
import { client } from "@/lib/sanity"
import { CATEGORY_BY_SLUG_QUERY, COMPARISONS_BY_CATEGORY_QUERY, SEO_SETTINGS_QUERY } from "@/lib/queries"
import type { Category, ProductComparison, SEOSettings } from "@/types/sanity"

export default function CategoryPage() {
  const params = useParams()
  const categorySlug = params.categorySlug as string
  const [category, setCategory] = useState<Category | null>(null)
  const [comparisons, setComparisons] = useState<ProductComparison[]>([])
  const [seoSettings, setSeoSettings] = useState<SEOSettings | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoryData, comparisonsData, seoData] = await Promise.all([
          client.fetch<Category>(CATEGORY_BY_SLUG_QUERY, { slug: categorySlug }),
          client.fetch<ProductComparison[]>(COMPARISONS_BY_CATEGORY_QUERY, { categorySlug }),
          client.fetch<SEOSettings>(SEO_SETTINGS_QUERY),
        ])

        setCategory(categoryData)
        setComparisons(comparisonsData)
        setSeoSettings(seoData)
      } catch (error) {
        console.error("Error fetching category data:", error)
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
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.562M15 6.306a7.962 7.962 0 00-6-.306M15 6.306V6a3 3 0 00-3-3H8a3 3 0 00-3 3v.306"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Category Not Found</h1>
          <p className="text-gray-600 mb-6">The category you're looking for doesn't exist.</p>
          <button className="bg-slate-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-700 transition-colors duration-200">
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.name} Product Comparisons`,
    description: category.description,
    url: `${seoSettings?.siteUrl || "https://comparehub.com"}/category/${categorySlug}`,
  }

  const stats = [
    {
      icon: TrendingUp,
      value: comparisons.length,
      label: "Active Comparisons",
      color: "text-blue-600",
    },
    {
      icon: Award,
      value: "4.6",
      label: "Average Rating",
      color: "text-yellow-600",
    },
    {
      icon: Clock,
      value: "Weekly",
      label: "Updated",
      color: "text-green-600",
    },
    {
      icon: Users,
      value: "10K+",
      label: "Users Helped",
      color: "text-purple-600",
    },
  ]

  return (
    <>
      <SEOHead
        title={category.seo?.metaTitle || `Best ${category.name} Products 2024 - Compare & Save | CompareHub`}
        description={
          category.seo?.metaDescription ||
          `${category.description}. Find the best deals and make informed decisions with our detailed product comparisons. Updated weekly with expert reviews.`
        }
        keywords={
          (category.seo?.keywords || []).join(", ") ||
          `${category.name.toLowerCase()}, product comparison, reviews, best ${category.name.toLowerCase()}, buying guide, 2024`
        }
        canonicalUrl={`${seoSettings?.siteUrl || "https://comparehub.com"}/category/${categorySlug}`}
        structuredData={structuredData}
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
              <div className="inline-flex items-center px-4 py-2 bg-slate-100 rounded-full text-slate-600 text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-slate-600 rounded-full mr-2 animate-pulse"></span>
                Category: {category.name}
              </div>

              <h1 className="font-heading text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Best <span className="text-slate-600">{category.name}</span> Products
              </h1>

              <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8 leading-relaxed">
                {category.description}. Discover top-rated products with detailed comparisons, expert reviews, and real
                user feedback to make the perfect choice.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
                {stats.map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                      className="bg-white rounded-lg p-4 shadow-sm border border-gray-100"
                    >
                      <Icon className={`h-6 w-6 ${stat.color} mx-auto mb-2`} />
                      <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {comparisons.length > 0 ? (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-center mb-12"
                >
                  <h2 className="font-heading text-3xl font-bold text-gray-900 mb-4">Featured Comparisons</h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Carefully curated product comparisons to help you make informed decisions
                  </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {comparisons.map((product, index) => (
                    <ProductCard key={product._id} product={product} index={index} />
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
                <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-8l-4 4m0 0l-4-4m4 4V3"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">No Comparisons Yet</h3>
                <p className="text-gray-600 max-w-md mx-auto mb-6">
                  We're working on adding more product comparisons to this category. Check back soon for exciting new
                  content!
                </p>
                <button className="bg-slate-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-700 transition-colors duration-200">
                  Browse Other Categories
                </button>
              </motion.div>
            )}
          </div>
        </section>

        {/* Category Info Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="prose prose-lg max-w-none"
            >
              <h2 className="font-heading text-3xl font-bold text-gray-900 mb-6">
                Why Compare {category.name} Products?
              </h2>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Making the right choice in {category.name.toLowerCase()} can be overwhelming with so many options
                    available. Our detailed comparisons help you understand the key differences between products,
                    compare features side-by-side, and find the best value for your needs and budget.
                  </p>

                  <h3 className="font-heading text-xl font-semibold text-gray-900 mb-4">Our Comparison Process</h3>
                  <ul className="text-gray-600 space-y-3">
                    <li className="flex items-start space-x-3">
                      <span className="w-2 h-2 bg-slate-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span>Extensive research and hands-on testing</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="w-2 h-2 bg-slate-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span>Real user reviews and expert opinions</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="w-2 h-2 bg-slate-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span>Price comparison across multiple retailers</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="w-2 h-2 bg-slate-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span>Regular updates to reflect market changes</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-heading text-xl font-semibold text-gray-900 mb-4">What Makes Us Different</h3>
                  <ul className="text-gray-600 space-y-3">
                    <li className="flex items-start space-x-3">
                      <Award className="h-5 w-5 text-slate-600 mt-0.5 flex-shrink-0" />
                      <span>Unbiased recommendations based on value</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <TrendingUp className="h-5 w-5 text-slate-600 mt-0.5 flex-shrink-0" />
                      <span>Data-driven analysis and comparisons</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <Users className="h-5 w-5 text-slate-600 mt-0.5 flex-shrink-0" />
                      <span>Community feedback and real experiences</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <Clock className="h-5 w-5 text-slate-600 mt-0.5 flex-shrink-0" />
                      <span>Weekly updates with latest products</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  )
}
