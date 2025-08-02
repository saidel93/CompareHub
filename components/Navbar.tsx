"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ShoppingCart } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { client } from "@/lib/sanity"
import { CATEGORIES_QUERY } from "@/lib/queries"
import type { Category } from "@/types/sanity"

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
        console.error("Error fetching categories:", error)
      }
    }

    fetchCategories()
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <ShoppingCart className="h-8 w-8 text-slate-600" />
            <span className="font-heading font-bold text-xl text-slate-800">CompareHub</span>
          </Link>

          <div className="hidden lg:flex items-center space-x-8">
            <Link
              href="/"
              className={`font-medium transition-colors duration-200 ${
                isActive("/") ? "text-slate-600" : "text-gray-600 hover:text-slate-600"
              }`}
            >
              Home
            </Link>
            {categories.map((category) => (
              <Link
                key={category._id}
                href={`/category/${category.slug.current}`}
                className={`font-medium transition-colors duration-200 ${
                  isActive(`/category/${category.slug.current}`)
                    ? "text-slate-600"
                    : "text-gray-600 hover:text-slate-600"
                }`}
              >
                {category.name}
              </Link>
            ))}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md text-gray-600 hover:text-slate-600 hover:bg-gray-100"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-200"
          >
            <div className="px-4 py-2 space-y-1">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md font-medium ${
                  isActive("/") ? "text-slate-600 bg-gray-100" : "text-gray-600 hover:text-slate-600 hover:bg-gray-50"
                }`}
              >
                Home
              </Link>
              {categories.map((category) => (
                <Link
                  key={category._id}
                  href={`/category/${category.slug.current}`}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 rounded-md font-medium ${
                    isActive(`/category/${category.slug.current}`)
                      ? "text-slate-600 bg-gray-100"
                      : "text-gray-600 hover:text-slate-600 hover:bg-gray-50"
                  }`}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
