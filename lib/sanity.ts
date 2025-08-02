import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'

export const client = createClient({
  projectId: 'os14dpq9', // Your project ID
  dataset: 'production',
  useCdn: false, // Set to false for development to get fresh data
  apiVersion: '2024-01-01',
  token: process.env.NEXT_PUBLIC_SANITY_TOKEN, // Add this if you need authenticated requests
})

const builder = imageUrlBuilder(client)

export function urlFor(source: SanityImageSource) {
  return builder.image(source)
}

// Helper function to get image URL with fallback
export function getImageUrl(
  image?: SanityImageSource,
  imageUrl?: string,
  width = 400,
  height = 300
): string {
  if (image) {
    return urlFor(image).width(width).height(height).url()
  }
  if (imageUrl) {
    return imageUrl
  }
  return `/placeholder.svg?height=${height}&width=${width}&text=No+Image`
}
