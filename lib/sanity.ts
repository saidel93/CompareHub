import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'

export const client = createClient({
  projectId: 'os14dpq9', // Replace with your actual project ID
  dataset: 'production',
  useCdn: true,
  apiVersion: '2024-01-01', // Use a stable API version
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
