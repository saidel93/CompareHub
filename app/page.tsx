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
import SEOHead from '@/components/SEOHead'
import { client } from '@/lib/sanity'
import {
  CATEGORIES_QUERY,
  FEATURED_COMPARISONS_QUERY,
  RECENT_COMPARISONS_QUERY,
  SEO_SETTINGS_QUERY,
} from '@/lib/queries'
import type { Category, ProductComparison, SEOSettings } from '@/types/sanity'

export default function HomePage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [featuredComparisons, setFeaturedComparisons] = useState<
    ProductComparison[]
  >([])
  const [recentComparisons, setRecentComparisons] = useState<
    ProductComparison[]
  >([])
  const [seoSettings, setSeoSettings] = useState<SEOSettings | null>(null)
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
            client.fetch<SEOSettings>(SEO_SETTINGS_QUERY),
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
        setSeoSettings(seoData)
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

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: seoSettings?.siteName || 'CompareHub',
    description:
      seoSettings?.defaultMetaDescription ||
      'Compare the best products in tech, lifestyle, travel, and more',
    url: seoSettings?.siteUrl || 'https://comparehub.com',
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-slate-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading data from Sanity...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <SEOHead
        title={
          seoSettings?.defaultMetaTitle ||
          'CompareHub - Best Product Comparisons & Reviews 2024'
        }
        description={seoSettings?.defaultMetaDescription}
        keywords={(seoSettings?.defaultKeywords || []).join(', ')}
        structuredData={structuredData}
        seoSettings={seoSettings}
      />

      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-slate-50 via-white to-gray-100 py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="inline-flex items-center px-4 py-2 bg-slate-100 rounded-full text-slate-600 text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                Trusted by 50,000+ shoppers
              </div>
              <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
                Compare the{' '}
                <span className="text-slate-600">Best Products</span>
                <br className="hidden md:block" />
                <span className="text-3xl md:text-5xl lg:text-6xl text-gray-700">
                  Make Smart Choices
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
                Compare the best products in tech, lifestyle, travel, and more —
                powered by real reviews and Amazon affiliate recommendations.
                Find your perfect product in minutes, not hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                {categories.length > 0 && (
                  <Link
                    href={`/category/${categories[0].slug.current}`}
                    className="bg-slate-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-slate-700 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    <span>Start Comparing</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                )}
                <button className="border-2 border-slate-600 text-slate-600 px-8 py-4 rounded-lg font-semibold hover:bg-slate-50 transition-all duration-200 flex items-center justify-center space-x-2">
                  <Search className="h-5 w-5" />
                  <span>Browse Categories</span>
                </button>
              </div>
              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span>4.8/5 Average Rating</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4 text-green-500" />
                  <span>Verified Reviews</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="h-4 w-4 text-blue-500" />
                  <span>Updated Daily</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Why Choose CompareHub?
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  We make product comparison simple, accurate, and trustworthy
                  with cutting-edge technology
                </p>
              </motion.div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="text-center p-8 rounded-xl hover:shadow-lg transition-all duration-300 group border border-gray-100 hover:border-gray-200"
                  >
                    <div
                      className={`w-16 h-16 ${feature.bgColor} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className={`h-8 w-8 ${feature.color}`} />
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-gray-900 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Popular Categories
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Explore our most popular product categories with detailed
                  comparisons
                </p>
              </motion.div>
            </div>

            {categories.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categories.map((category, index) => (
                  <motion.div
                    key={category._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Link
                      href={`/category/${category.slug.current}`}
                      className="block bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group border border-gray-100"
                    >
                      <h3 className="font-heading text-xl font-bold text-gray-900 mb-3 group-hover:text-slate-600 transition-colors duration-200">
                        {category.name}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {category.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">
                          {category.productCount || 0} comparisons
                        </span>
                        <ArrowRight className="h-5 w-5 text-slate-600 group-hover:translate-x-1 transition-transform duration-200" />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600">
                  No categories found. Please check your Sanity data.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Recent Comparisons Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Latest Comparisons
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Discover our most recent product comparisons and find your
                  perfect match
                </p>
              </motion.div>
            </div>

            {recentComparisons.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {recentComparisons.slice(0, 8).map((product, index) => (
                    <ProductCard
                      key={product._id}
                      product={product}
                      index={index}
                    />
                  ))}
                </div>
                {categories.length > 0 && (
                  <div className="text-center mt-12">
                    <Link
                      href={`/category/${categories[0].slug.current}`}
                      className="inline-flex items-center space-x-2 bg-slate-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-slate-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                      <span>View All Comparisons</span>
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600">
                  No comparisons found. Please check your Sanity data.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-gradient-to-br from-slate-600 to-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
                  Smart Shopping Made Simple
                </h2>
                <p className="text-xl text-slate-200 max-w-3xl mx-auto">
                  Join thousands of smart shoppers who trust our comparisons to
                  make better decisions
                </p>
              </motion.div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="text-center p-6"
                  >
                    <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-white mb-2">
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
                    className="inline-flex items-center space-x-2 bg-white text-slate-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    <span>Start Comparing Now</span>
                    <ArrowRight className="h-5 w-5" />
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
