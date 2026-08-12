import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId } from '../env'

const isDev = process.env.NODE_ENV === 'development'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: !isDev,
  // In dev, show draft documents so you don't have to publish to see content.
  // Requires SANITY_API_READ_TOKEN in .env.local
  perspective: isDev ? 'previewDrafts' : 'published',
  token: isDev ? process.env.SANITY_API_READ_TOKEN : undefined,
})


