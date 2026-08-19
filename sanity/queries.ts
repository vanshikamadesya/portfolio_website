import { groq } from 'next-sanity'

export const profileQuery = groq`
  *[_type == "profile"][0] {
    _id,
    name,
    designation,
    bio,
    email,
    phone,
    location,
    "profileImageUrl": profileImage.asset->url,
    resumeUrl
  }
`

export const projectsQuery = groq`
  *[_type == "project"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    description,
    "imageUrls": images[].asset->url,
    technologies,
    githubUrl,
    liveUrl,
    featured,
    publishedAt
  }
`

export const featuredProjectsQuery = groq`
  *[_type == "project" && featured == true] | order(publishedAt desc)[0...3] {
    _id,
    title,
    slug,
    description,
    "imageUrls": images[].asset->url,
    technologies,
    githubUrl,
    liveUrl,
    featured,
    publishedAt
  }
`

export const projectBySlugQuery = groq`
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    description,
    "imageUrls": images[].asset->url,
    technologies,
    githubUrl,
    liveUrl,
    featured,
    publishedAt
  }
`

export const experiencesQuery = groq`
  *[_type == "experience"] | order(startDate desc) {
    _id,
    company,
    role,
    startDate,
    endDate,
    description,
    technologies
  }
`

export const skillsQuery = groq`
  *[_type == "skill"] | order(category asc, name asc) {
    _id,
    name,
    category,
    icon
  }
`

export const socialsQuery = groq`
  *[_type == "social"] | order(platform asc) {
    _id,
    platform,
    url,
    icon
  }
`

export const blogsQuery = groq`
  *[_type == "blog"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    "coverImageUrl": coverImage.asset->url,
    excerpt,
    publishedAt
  }
`

export const blogBySlugQuery = groq`
  *[_type == "blog" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    "coverImageUrl": coverImage.asset->url,
    content,
    publishedAt
  }
`
