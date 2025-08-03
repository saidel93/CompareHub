'use client'

import {
  CATEGORY_BY_SLUG_QUERY,
  PRODUCT_TYPES_BY_CATEGORY_QUERY,
  COMPARISONS_BY_CATEGORY_QUERY,
} from '@/lib/queries'
import type { Category, ProductType, ProductComparison } from '@/types/sanity'
import { motion } from 'framer-motion'
import ProductCard from '@/components/ProductCard'
import {
  ArrowRight,
  LineChart,
  Award,
  Clock,
  Users,
  ShieldCheck,
} from 'lucide-react'
import { client } from '@/lib/sanity'

export default async function CategoryClientPage({
  params,
}: {
  params: { categorySlug: string }
}) {
  const categorySlug = params.categorySlug

  const [category, productTypes, comparisons] = await Promise.all([
    client.fetch<Category>(CATEGORY_BY_SLUG_QUERY, { slug: categorySlug }),
    client.fetch<ProductType[]>(PRODUCT_TYPES_BY_CATEGORY_QUERY, {
      categorySlug,
    }),
    client.fetch<ProductComparison[]>(COMPARISONS_BY_CATEGORY_QUERY, {
      categorySlug,
    }),
  ])

  if (!category) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <h1 className="mb-4 text-3xl font-bold text-gray-900">
            Category Not Found
          </h1>
          <p className="mb-6 text-gray-600">
            The category you're looking for doesn't exist.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Category Header */}
      <section className="border-b border-gray-200 bg-gradient-to-br from-white to-gray-100">
        <div className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            {/* Category Chip - MOVED TO TOP */}
            <div className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-gray-800 bg-white rounded-full shadow-sm ring-1 ring-inset ring-gray-200">
              <span className="w-2 h-2 mr-2 rounded-full bg-slate-600" />
              Category: {category.name}
            </div>
            <h1 className="mb-6 text-4xl font-bold text-gray-900 font-heading md:text-6xl">
              Best <span className="text-slate-600">{category.name}</span>{' '}
              Products
            </h1>
            <p className="max-w-4xl mx-auto mb-8 text-xl leading-relaxed text-gray-600">
              {category.description}
            </p>
          </motion.div>
        </div>
      </section>
      {/* Stats Section */}
      <section className="py-12 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-center justify-center p-4 text-center bg-white rounded-lg shadow-sm">
              <LineChart className="w-8 h-8 mb-3 text-slate-600" />
              <div className="mb-1 text-3xl font-bold text-gray-900">
                {comparisons.length}
              </div>
              <p className="text-sm text-gray-600">Active Comparisons</p>
            </div>
            <div className="flex flex-col items-center justify-center p-4 text-center bg-white rounded-lg shadow-sm">
              <Award className="w-8 h-8 mb-3 text-yellow-500" />
              <div className="mb-1 text-3xl font-bold text-gray-900">4.6</div>
              <p className="text-sm text-gray-600">Average Rating</p>
            </div>
            <div className="flex flex-col items-center justify-center p-4 text-center bg-white rounded-lg shadow-sm">
              <Clock className="w-8 h-8 mb-3 text-green-500" />
              <div className="mb-1 text-3xl font-bold text-gray-900">
                Weekly
              </div>
              <p className="text-sm text-gray-600">Updated</p>
            </div>
            <div className="flex flex-col items-center justify-center p-4 text-center bg-white rounded-lg shadow-sm">
              <Users className="w-8 h-8 mb-3 text-purple-500" />
              <div className="mb-1 text-3xl font-bold text-gray-900">10K+</div>
              <p className="text-sm text-gray-600">Users Helped</p>
            </div>
          </div>
        </div>
      </section>
      {/* All Comparisons Section */}
      <section className="py-16 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          {comparisons.length > 0 ? (
            <>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-12 text-center"
              >
                <h2 className="mb-4 text-3xl font-bold text-gray-900 font-heading">
                  All {category.name} Comparisons
                </h2>
                <p className="max-w-2xl mx-auto text-gray-600">
                  Browse all product comparisons in the {category.name} category
                </p>
              </motion.div>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
              className="py-16 text-center"
            >
              <h3 className="mb-4 text-2xl font-bold text-gray-900">
                No Comparisons Yet
              </h3>
              <p className="max-w-md mx-auto mb-6 text-gray-600">
                We're working on adding more product comparisons to this
                category. Check back soon!
              </p>
            </motion.div>
          )}
        </div>
      </section>
      {/* Why Compare Section */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-bold text-center text-gray-900 font-heading md:text-4xl">
            Why Compare <span className="text-slate-600">{category.name}</span>{' '}
            Products?
          </h2>
          <div className="grid items-start grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-8 text-lg leading-relaxed text-gray-700">
                Making the right choice in {category.name.toLowerCase()} can be
                overwhelming with so many options available. Our detailed
                comparisons help you understand the key differences between
                products, compare features side-by-side, and find the best value
                for your needs and budget.
              </p>
              <h3 className="mb-4 text-2xl font-bold text-gray-900 font-heading">
                Our Comparison Process
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <ArrowRight className="w-5 h-5 mt-1 mr-2 text-slate-600 shrink-0" />
                  Extensive research and hands-on testing
                </li>
                <li className="flex items-start">
                  <ArrowRight className="w-5 h-5 mt-1 mr-2 text-slate-600 shrink-0" />
                  Real user reviews and expert opinions
                </li>
                <li className="flex items-start">
                  <ArrowRight className="w-5 h-5 mt-1 mr-2 text-slate-600 shrink-0" />
                  Price comparison across multiple retailers
                </li>
                <li className="flex items-start">
                  <ArrowRight className="w-5 h-5 mt-1 mr-2 text-slate-600 shrink-0" />
                  Regular updates to reflect market changes
                </li>
              </ul>
            </div>
            <div className="p-8 rounded-lg shadow-inner bg-gray-50">
              <h3 className="mb-6 text-2xl font-bold text-gray-900 font-heading">
                What Makes Us Different
              </h3>
              <ul className="space-y-5 text-gray-700">
                <li className="flex items-center">
                  <ShieldCheck className="w-6 h-6 mr-3 text-slate-600 shrink-0" />
                  Unbiased recommendations based on value
                </li>
                <li className="flex items-center">
                  <LineChart className="w-6 h-6 mr-3 text-slate-600 shrink-0" />
                  Data-driven analysis and comparisons
                </li>
                <li className="flex items-center">
                  <Users className="w-6 h-6 mr-3 text-slate-600 shrink-0" />
                  Community feedback and real experiences
                </li>
                <li className="flex items-center">
                  <Clock className="w-6 h-6 mr-3 text-slate-600 shrink-0" />
                  Weekly updates with latest products
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
