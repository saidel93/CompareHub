'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ShoppingCart } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { client } from '@/lib/sanity'
import { CATEGORIES_QUERY } from '@/lib/queries'
import type { Category } from '@/types/sanity'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [categories, setCategories] = useState<Category[]>([])
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await client.fetch<Category[]>(CATEGORIES_QUERY)
        setCategories(data)
      } catch (error) {
        console.error('Error fetching categories:', error)
      }
    }

    fetchCategories()
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
        <div className="flex justify-between items-center h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 flex-shrink-0">
            <ShoppingCart className="h-7 w-7 text-slate-600" />
            <span className="font-heading font-bold text-lg text-slate-800 hidden sm:block">
              CompareHub
            </span>
            <span className="font-heading font-bold text-lg text-slate-800 sm:hidden">
              CH
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1 flex-1 justify-center overflow-x-auto max-w-5xl">
            <Link
              href="/"
              className={`px-2 py-2 text-sm font-medium transition-colors duration-200 rounded-md whitespace-nowrap flex-shrink-0 ${
                isActive('/')
                  ? 'text-slate-700 bg-slate-100'
                  : 'text-gray-600 hover:text-slate-700 hover:bg-slate-50'
              }`}
            >
              Home
            </Link>

            {categories.map((category) => (
              <Link
                key={category._id}
                href={`/category/${category.slug.current}`}
                className={`px-2 py-2 text-sm font-medium transition-colors duration-200 rounded-md whitespace-nowrap flex-shrink-0 ${
                  isActive(`/category/${category.slug.current}`)
                    ? 'text-slate-700 bg-slate-100'
                    : 'text-gray-600 hover:text-slate-700 hover:bg-slate-50'
                }`}
              >
                {category.name}
              </Link>
            ))}
          </div>

          {/* Medium screens - Horizontal scrollable */}
          <div className="hidden md:flex lg:hidden items-center flex-1 ml-4">
            <div className="flex items-center space-x-1 overflow-x-auto scrollbar-hide pb-2 -mb-2">
              <Link
                href="/"
                className={`px-2 py-2 text-sm font-medium transition-colors duration-200 rounded-md whitespace-nowrap flex-shrink-0 ${
                  isActive('/')
                    ? 'text-slate-700 bg-slate-100'
                    : 'text-gray-600 hover:text-slate-700 hover:bg-slate-50'
                }`}
              >
                Home
              </Link>
              {categories.map((category) => (
                <Link
                  key={category._id}
                  href={`/category/${category.slug.current}`}
                  className={`px-2 py-2 text-sm font-medium transition-colors duration-200 rounded-md whitespace-nowrap flex-shrink-0 ${
                    isActive(`/category/${category.slug.current}`)
                      ? 'text-slate-700 bg-slate-100'
                      : 'text-gray-600 hover:text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-slate-600 hover:bg-gray-100 flex-shrink-0"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-200"
          >
            <div className="px-4 py-3 space-y-1 max-h-96 overflow-y-auto">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-sm font-medium ${
                  isActive('/')
                    ? 'text-slate-700 bg-slate-100'
                    : 'text-gray-600 hover:text-slate-700 hover:bg-slate-50'
                }`}
              >
                Home
              </Link>
              {categories.map((category) => (
                <Link
                  key={category._id}
                  href={`/category/${category.slug.current}`}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 rounded-md text-sm font-medium ${
                    isActive(`/category/${category.slug.current}`)
                      ? 'text-slate-700 bg-slate-100'
                      : 'text-gray-600 hover:text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </nav>
  )
}
