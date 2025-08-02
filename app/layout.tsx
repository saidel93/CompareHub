import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/Navbar"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "CompareHub - Best Product Comparisons & Reviews 2024",
  description:
    "Compare the best products in tech, lifestyle, travel, and more. Find the perfect product with our detailed comparisons and Amazon affiliate recommendations.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <main className="pt-16">{children}</main>
        </div>
      </body>
    </html>
  )
}
