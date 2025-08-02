'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Star, ShoppingCart } from 'lucide-react'
import { getImageUrl } from '@/lib/sanity'
import type { ProductComparison } from '@/types/sanity'

interface ProductCardProps {
  product: ProductComparison
  index?: number
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const imageUrl = getImageUrl(product.image, product.imageUrl, 400, 300)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={imageUrl || '/placeholder.svg'}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {product.rating && (
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1 shadow-lg">
            <Star className="h-4 w-4 text-yellow-500 fill-current" />
            <span className="text-sm font-semibold text-gray-800">
              {product.rating}
            </span>
          </div>
        )}
        {product.category && (
          <div className="absolute top-3 left-3 bg-slate-600/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wide">
            {product.category.name}
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="font-heading font-bold text-lg text-gray-900 mb-3 line-clamp-2 group-hover:text-slate-600 transition-colors duration-200">
          {product.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
          {product.description}
        </p>
        <div className="flex items-center justify-between mb-6">
          <div className="flex flex-col">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-slate-600">
                ${product.priceRange}
              </span>
            </div>
            <span className="text-xs text-gray-500 mt-1">starting from</span>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-1 text-slate-600">
              <ShoppingCart className="h-4 w-4" />
              <span className="text-sm font-medium">
                {product.productCount || 0}
              </span>
            </div>
            <span className="text-xs text-gray-500">products</span>
          </div>
        </div>
        <Link
          href={`/comparison/${product.slug.current}`}
          className="w-full bg-gradient-to-r from-slate-600 to-slate-700 text-white py-3 px-4 rounded-lg font-semibold hover:from-slate-700 hover:to-slate-800 transition-all duration-200 flex items-center justify-center space-x-2 group/btn shadow-lg hover:shadow-xl"
        >
          <span>Compare Now</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
        </Link>
      </div>
      {/* Subtle bottom accent */}
      <div className="h-1 bg-gradient-to-r from-slate-400 to-slate-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
    </motion.div>
  )
}
