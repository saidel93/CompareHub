'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Search,
  TrendingUp,
  Award,
  Users,
  ArrowRight,
  Star,
  Shield,
  Zap,
} from 'lucide-react'
import ProductCard from '@/components/ProductCard'
import { client } from '@/lib/sanity'
import {
  CATEGORIES_QUERY,
  FEATURED_COMPARISONS_QUERY,
  RECENT_COMPARISONS_QUERY,
  SEO_SETTINGS_QUERY, // Still needed for client-side data if you use it for anything other than metadata
} from '@/lib/queries'
import type { Category, ProductComparison, SEOSettings } from '@/types/sanity'

export default function HomePageContent() {
  const [categories, setCategories] = useState<Category[]>([])
  const [featuredComparisons, setFeaturedComparisons] = useState<
    ProductComparison[]
  >([])
  const [recentComparisons, setRecentComparisons] = useState<
    ProductComparison[]
  >([])
  const [seoSettings, setSeoSettings] = useState<SEOSettings | null>(null) // Keep if you need seoSettings for client-side logic
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Fetching data from Sanity...')
        const [categoriesData, featuredData, recentData, seoData] =
          await Promise.all([
            client.fetch<Category[]>(CATEGORIES_QUERY),
            client.fetch<ProductComparison[]>(FEATURED_COMPARISONS_QUERY),
            client.fetch<ProductComparison[]>(RECENT_COMPARISONS_QUERY),
            client.fetch<SEOSettings>(SEO_SETTINGS_QUERY), // Fetching here for client-side use if needed
          ])
        console.log('Data fetched:', {
          categories: categoriesData.length,
          featured: featuredData.length,
          recent: recentData.length,
          seo: !!seoData,
        })
        setCategories(categoriesData.slice(0, 6))
        setFeaturedComparisons(featuredData)
        setRecentComparisons(recentData)
        setSeoSettings(seoData) // Set state for client-side use
      } catch (error) {
        console.error('Error fetching homepage data:', error)
        setError(error instanceof Error ? error.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const features = [
    {
      icon: Search,
      title: 'Smart Comparisons',
      description:
        'AI-powered product analysis to help you make informed decisions',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: TrendingUp,
      title: 'Latest Trends',
      description: 'Stay updated with the newest products and market trends',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: Award,
      title: 'Expert Reviews',
      description: 'Detailed reviews from industry experts and real users',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Reviews and ratings from thousands of verified buyers',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ]

  const benefits = [
    {
      icon: Shield,
      title: 'Trusted Reviews',
      description: 'Verified user reviews and expert analysis',
    },
    {
      icon: Zap,
      title: 'Quick Decisions',
      description: 'Find the perfect product in minutes, not hours',
    },
    {
      icon: Star,
      title: 'Best Value',
      description: 'Compare prices and features to get the best deal',
    },
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-32 h-32 mx-auto mb-4 border-b-2 rounded-full animate-spin border-slate-600"></div>
          <p className="text-gray-600">Loading data from Sanity...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center text-red-600">
          <h2 className="mb-4 text-2xl font-bold">Error Loading Data</h2>
          <p>{error}</p>
          <p className="mt-4 text-gray-600">
            Please check your network connection or Sanity configuration.
          </p>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-gray-100 lg:py-28">
          <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium rounded-full bg-slate-100 text-slate-600">
                <span className="w-2 h-2 mr-2 bg-green-500 rounded-full animate-pulse"></span>
                Trusted by 50,000+ shoppers
              </div>
              <h1 className="mb-6 text-4xl font-bold text-gray-900 font-heading md:text-6xl lg:text-7xl">
                Compare the{' '}
                <span className="text-slate-600">Best Products</span>
                <br className="hidden md:block" />
                <span className="text-3xl text-gray-700 md:text-5xl lg:text-6xl">
                  Make Smart Choices
                </span>
              </h1>
              <p className="max-w-4xl mx-auto mb-8 text-xl leading-relaxed text-gray-600">
                Compare the best products in tech, lifestyle, travel, and more —
                powered by real reviews and Amazon affiliate recommendations.
                Find your perfect product in minutes, not hours.
              </p>
              <div className="flex flex-col justify-center gap-4 mb-12 sm:flex-row">
                {categories.length > 0 && (
                  <Link
                    href={`/category/${categories[0].slug.current}`}
                    className="flex items-center justify-center px-8 py-4 space-x-2 font-semibold text-white transition-all duration-200 transform rounded-lg shadow-lg bg-slate-600 hover:bg-slate-700 hover:shadow-xl hover:-translate-y-1"
                  >
                    <span>Start Comparing</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                )}
                <button className="flex items-center justify-center px-8 py-4 space-x-2 font-semibold transition-all duration-200 border-2 rounded-lg border-slate-600 text-slate-600 hover:bg-slate-50">
                  <Search className="w-5 h-5" />
                  <span>Browse Categories</span>
                </button>
              </div>
              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span>4.8/5 Average Rating</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span>Verified Reviews</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-blue-500" />
                  <span>Updated Daily</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="mb-4 text-3xl font-bold text-gray-900 font-heading md:text-4xl">
                  Why Choose CompareHub?
                </h2>
                <p className="max-w-3xl mx-auto text-xl text-gray-600">
                  We make product comparison simple, accurate, and trustworthy
                  with cutting-edge technology
                </p>
              </motion.div>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="p-8 text-center transition-all duration-300 border border-gray-100 rounded-xl hover:shadow-lg group hover:border-gray-200"
                  >
                    <div
                      className={`w-16 h-16 ${feature.bgColor} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className={`h-8 w-8 ${feature.color}`} />
                    </div>
                    <h3 className="mb-3 text-xl font-semibold text-gray-900 font-heading">
                      {feature.title}
                    </h3>
                    <p className="leading-relaxed text-gray-600">
                      {feature.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
        {/* Categories Section */}
        <section className="py-20 bg-gray-50">
          <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="mb-4 text-3xl font-bold text-gray-900 font-heading md:text-4xl">
                  Popular Categories
                </h2>
                <p className="max-w-3xl mx-auto text-xl text-gray-600">
                  Explore our most popular product categories with detailed
                  comparisons
                </p>
              </motion.div>
            </div>
            {categories.length > 0 ? (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {categories.map((category, index) => (
                  <motion.div
                    key={category._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Link
                      href={`/category/${category.slug.current}`}
                      className="block p-8 transition-all duration-300 transform bg-white border border-gray-100 shadow-lg rounded-xl hover:shadow-xl hover:-translate-y-1 group"
                    >
                      <h3 className="mb-3 text-xl font-bold text-gray-900 transition-colors duration-200 font-heading group-hover:text-slate-600">
                        {category.name}
                      </h3>
                      <p className="mb-4 leading-relaxed text-gray-600">
                        {category.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">
                          {category.productCount || 0} comparisons
                        </span>
                        <ArrowRight className="w-5 h-5 transition-transform duration-200 text-slate-600 group-hover:translate-x-1" />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center">
                <p className="text-gray-600">
                  No categories found. Please check your Sanity data.
                </p>
              </div>
            )}
          </div>
        </section>
        {/* Recent Comparisons Section */}
        <section className="py-20 bg-white">
          <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="mb-4 text-3xl font-bold text-gray-900 font-heading md:text-4xl">
                  Latest Comparisons
                </h2>
                <p className="max-w-3xl mx-auto text-xl text-gray-600">
                  Discover our most recent product comparisons and find your
                  perfect match
                </p>
              </motion.div>
            </div>
            {recentComparisons.length > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {recentComparisons.slice(0, 8).map((product, index) => (
                    <ProductCard
                      key={product._id}
                      product={product}
                      index={index}
                    />
                  ))}
                </div>
                {categories.length > 0 && (
                  <div className="mt-12 text-center">
                    <Link
                      href={`/category/${categories[0].slug.current}`}
                      className="inline-flex items-center px-8 py-4 space-x-2 font-semibold text-white transition-all duration-200 transform rounded-lg shadow-lg bg-slate-600 hover:bg-slate-700 hover:shadow-xl hover:-translate-y-1"
                    >
                      <span>View All Comparisons</span>
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                )}
              </>
            ) : (
              <div className="py-12 text-center">
                <p className="text-gray-600">
                  No comparisons found. Please check your Sanity data.
                </p>
              </div>
            )}
          </div>
        </section>
        {/* Benefits Section */}
        <section className="py-20 bg-gradient-to-br from-slate-600 to-slate-800">
          <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="mb-4 text-3xl font-bold text-white font-heading md:text-4xl">
                  Smart Shopping Made Simple
                </h2>
                <p className="max-w-3xl mx-auto text-xl text-slate-200">
                  Join thousands of smart shoppers who trust our comparisons to
                  make better decisions
                </p>
              </motion.div>
            </div>
            <div className="grid grid-cols-1 gap-8 mb-12 md:grid-cols-3">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="p-6 text-center"
                  >
                    <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-white/10">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold text-white font-heading">
                      {benefit.title}
                    </h3>
                    <p className="text-slate-200">{benefit.description}</p>
                  </motion.div>
                )
              })}
            </div>
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                {categories.length > 0 && (
                  <Link
                    href={`/category/${categories[0].slug.current}`}
                    className="inline-flex items-center px-8 py-4 space-x-2 font-semibold transition-all duration-200 transform bg-white rounded-lg shadow-lg text-slate-600 hover:bg-gray-100 hover:shadow-xl hover:-translate-y-1"
                  >
                    <span>Start Comparing Now</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
