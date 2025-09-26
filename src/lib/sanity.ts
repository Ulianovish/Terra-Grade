import { createClient } from '@sanity/client'
import type { PortableTextBlock } from '@portabletext/types'
import type { ImageAsset, Slug } from '@sanity/types'

// Sanity client configuration
// Check if we have valid Sanity credentials
const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID
const dataset = import.meta.env.PUBLIC_SANITY_DATASET
const token = import.meta.env.SANITY_API_TOKEN

// Only create client if we have valid credentials
const hasValidCredentials = projectId && 
  dataset && 
  projectId !== 'temp1234' && 
  projectId !== 'your_project_id_here' &&
  !projectId.startsWith('temp') &&
  token !== 'sk-temp-token-replace-with-real-from-sanity-dashboard'

export const sanityClient = hasValidCredentials ? createClient({
  projectId,
  dataset,
  useCdn: false, // Set to false for fresh data
  apiVersion: '2024-01-01',
  token,
}) : null

// Helper function to check if Sanity is configured
export const isSanityConfigured = () => hasValidCredentials

// Type definitions
export interface SanityImage {
  _type: 'image'
  asset: ImageAsset
  alt?: string
  hotspot?: {
    x: number
    y: number
    height: number
    width: number
  }
}

export interface Service {
  _id: string
  _type: 'service'
  title: string
  slug: Slug
  shortDescription: string
  fullDescription: PortableTextBlock[]
  featuredImage: SanityImage
  imageGallery?: SanityImage[]
  features?: string[]
  price?: {
    startingPrice?: number
    priceRange?: string
    contactForQuote?: boolean
  }
  order: number
  isActive: boolean
}

export interface PortfolioProject {
  _id: string
  _type: 'portfolioProject'
  title: string
  slug: Slug
  shortDescription: string
  fullDescription: PortableTextBlock[]
  featuredImage: SanityImage
  beforeImage?: SanityImage
  afterImage?: SanityImage
  imageGallery?: SanityImage[]
  location: string
  projectDate: string
  services?: Service[]
  projectSize?: string
  duration?: string
  challenges?: PortableTextBlock[]
  results?: PortableTextBlock[]
  isFeatured: boolean
  isActive: boolean
}

export interface CompanyInfo {
  _id: string
  _type: 'companyInfo'
  companyName: string
  tagline?: string
  mission?: PortableTextBlock[]
  vision?: PortableTextBlock[]
  values?: string[]
  aboutUs: PortableTextBlock[]
  foundedYear?: number
  yearsOfExperience?: number
  projectsCompleted?: number
  teamSize?: number
  contactInfo: {
    phone: string
    email: string
    address: string
    businessHours?: string
  }
  socialMedia?: {
    facebook?: string
    instagram?: string
    linkedin?: string
    twitter?: string
  }
  serviceAreas?: string[]
  certifications?: string[]
  companyLogo?: SanityImage
  heroImage?: SanityImage
}

export interface Testimonial {
  _id: string
  _type: 'testimonial'
  clientName: string
  clientTitle?: string
  company?: string
  testimonialText: string
  rating: number
  clientPhoto?: SanityImage
  projectReference?: PortfolioProject
  serviceReference?: Service
  location?: string
  date: string
  isFeatured: boolean
  isVerified: boolean
  order: number
  isActive: boolean
}

export interface SiteSettings {
  _id: string
  _type: 'siteSettings'
  title: string
  description: string
  keywords?: string[]
  siteUrl: string
  favicon?: SanityImage
  ogImage?: SanityImage
  headerSettings?: {
    showContactInfo?: boolean
    ctaButton?: {
      text?: string
      link?: string
    }
  }
  footerSettings?: {
    copyrightText?: string
    additionalLinks?: {
      title: string
      url: string
    }[]
  }
  homePageSettings?: {
    heroTitle?: string
    heroSubtitle?: string
    heroImage?: SanityImage
    ctaButtons?: {
      text: string
      link: string
      isPrimary: boolean
    }[]
  }
  contactFormSettings?: {
    emailRecipient?: string
    successMessage?: string
    errorMessage?: string
  }
  analyticsSettings?: {
    googleAnalyticsId?: string
    facebookPixelId?: string
  }
  maintenanceMode?: {
    enabled: boolean
    message?: string
  }
}

// Utility function to build image URLs
export function urlForImage(source: SanityImage) {
  if (!source?.asset?._ref) {
    return undefined
  }
  
  const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID
  const dataset = import.meta.env.PUBLIC_SANITY_DATASET
  
  // Extract image ID from reference
  const imageId = source.asset._ref.replace('image-', '').replace('-jpg', '.jpg').replace('-png', '.png').replace('-webp', '.webp')
  
  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${imageId}`
}

// GROQ Queries
const SERVICES_QUERY = `
  *[_type == "service" && isActive == true] | order(order asc) {
    _id,
    title,
    slug,
    shortDescription,
    fullDescription,
    featuredImage {
      asset,
      alt,
      hotspot
    },
    imageGallery[] {
      asset,
      alt,
      hotspot
    },
    features,
    price,
    order,
    isActive
  }
`

const PORTFOLIO_PROJECTS_QUERY = `
  *[_type == "portfolioProject" && isActive == true] | order(_createdAt desc) {
    _id,
    title,
    slug,
    shortDescription,
    fullDescription,
    featuredImage {
      asset,
      alt,
      hotspot
    },
    beforeImage {
      asset,
      alt,
      hotspot
    },
    afterImage {
      asset,
      alt,
      hotspot
    },
    imageGallery[] {
      asset,
      alt,
      hotspot
    },
    location,
    projectDate,
    services[]-> {
      _id,
      title,
      slug
    },
    projectSize,
    duration,
    challenges,
    results,
    isFeatured,
    isActive
  }
`

const FEATURED_PROJECTS_QUERY = `
  *[_type == "portfolioProject" && isActive == true && isFeatured == true] | order(_createdAt desc) {
    _id,
    title,
    slug,
    shortDescription,
    featuredImage {
      asset,
      alt,
      hotspot
    },
    location,
    projectDate,
    services[]-> {
      _id,
      title,
      slug
    }
  }
`

const TESTIMONIALS_QUERY = `
  *[_type == "testimonial" && isActive == true] | order(order asc) {
    _id,
    clientName,
    clientTitle,
    company,
    testimonialText,
    rating,
    clientPhoto {
      asset,
      alt,
      hotspot
    },
    projectReference-> {
      _id,
      title,
      slug
    },
    serviceReference-> {
      _id,
      title,
      slug
    },
    location,
    date,
    isFeatured,
    isVerified,
    order,
    isActive
  }
`

const FEATURED_TESTIMONIALS_QUERY = `
  *[_type == "testimonial" && isActive == true && isFeatured == true] | order(order asc) {
    _id,
    clientName,
    clientTitle,
    company,
    testimonialText,
    rating,
    clientPhoto {
      asset,
      alt,
      hotspot
    },
    location,
    date,
    isVerified
  }
`

const COMPANY_INFO_QUERY = `
  *[_type == "companyInfo"][0] {
    _id,
    companyName,
    tagline,
    mission,
    vision,
    values,
    aboutUs,
    foundedYear,
    yearsOfExperience,
    projectsCompleted,
    teamSize,
    contactInfo,
    socialMedia,
    serviceAreas,
    certifications,
    companyLogo {
      asset,
      alt,
      hotspot
    },
    heroImage {
      asset,
      alt,
      hotspot
    }
  }
`

const SITE_SETTINGS_QUERY = `
  *[_type == "siteSettings"][0] {
    _id,
    title,
    description,
    keywords,
    siteUrl,
    favicon {
      asset,
      alt
    },
    ogImage {
      asset,
      alt,
      hotspot
    },
    headerSettings,
    footerSettings,
    homePageSettings {
      heroTitle,
      heroSubtitle,
      heroImage {
        asset,
        alt,
        hotspot
      },
      ctaButtons
    },
    contactFormSettings,
    analyticsSettings,
    maintenanceMode
  }
`

// API Functions
export async function getServices(): Promise<Service[]> {
  if (!sanityClient) {
    console.warn('Sanity client not configured. Please check your environment variables.')
    return []
  }
  try {
    return await sanityClient.fetch(SERVICES_QUERY)
  } catch (error) {
    console.error('Error fetching services:', error)
    return []
  }
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  if (!sanityClient) {
    console.warn('Sanity client not configured. Please check your environment variables.')
    return null
  }
  
  const query = `*[_type == "service" && slug.current == $slug && isActive == true][0] {
    _id,
    title,
    slug,
    shortDescription,
    fullDescription,
    featuredImage {
      asset,
      alt,
      hotspot
    },
    imageGallery[] {
      asset,
      alt,
      hotspot
    },
    features,
    price,
    order,
    isActive
  }`
  
  try {
    return await sanityClient.fetch(query, { slug })
  } catch (error) {
    console.error('Error fetching service by slug:', error)
    return null
  }
}

export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  if (!sanityClient) {
    console.warn('Sanity client not configured. Please check your environment variables.')
    return []
  }
  try {
    return await sanityClient.fetch(PORTFOLIO_PROJECTS_QUERY)
  } catch (error) {
    console.error('Error fetching portfolio projects:', error)
    return []
  }
}

export async function getFeaturedProjects(): Promise<PortfolioProject[]> {
  if (!sanityClient) {
    console.warn('Sanity client not configured. Please check your environment variables.')
    return []
  }
  try {
    return await sanityClient.fetch(FEATURED_PROJECTS_QUERY)
  } catch (error) {
    console.error('Error fetching featured projects:', error)
    return []
  }
}

export async function getProjectBySlug(slug: string): Promise<PortfolioProject | null> {
  if (!sanityClient) {
    console.warn('Sanity client not configured. Please check your environment variables.')
    return null
  }
  
  const query = `*[_type == "portfolioProject" && slug.current == $slug && isActive == true][0] {
    _id,
    title,
    slug,
    shortDescription,
    fullDescription,
    featuredImage {
      asset,
      alt,
      hotspot
    },
    beforeImage {
      asset,
      alt,
      hotspot
    },
    afterImage {
      asset,
      alt,
      hotspot
    },
    imageGallery[] {
      asset,
      alt,
      hotspot
    },
    location,
    projectDate,
    services[]-> {
      _id,
      title,
      slug
    },
    projectSize,
    duration,
    challenges,
    results,
    isFeatured,
    isActive
  }`
  
  try {
    return await sanityClient.fetch(query, { slug })
  } catch (error) {
    console.error('Error fetching project by slug:', error)
    return null
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  if (!sanityClient) {
    console.warn('Sanity client not configured. Please check your environment variables.')
    return []
  }
  try {
    return await sanityClient.fetch(TESTIMONIALS_QUERY)
  } catch (error) {
    console.error('Error fetching testimonials:', error)
    return []
  }
}

export async function getFeaturedTestimonials(): Promise<Testimonial[]> {
  if (!sanityClient) {
    console.warn('Sanity client not configured. Please check your environment variables.')
    return []
  }
  try {
    return await sanityClient.fetch(FEATURED_TESTIMONIALS_QUERY)
  } catch (error) {
    console.error('Error fetching featured testimonials:', error)
    return []
  }
}

export async function getCompanyInfo(): Promise<CompanyInfo | null> {
  if (!sanityClient) {
    console.warn('Sanity client not configured. Please check your environment variables.')
    return null
  }
  try {
    return await sanityClient.fetch(COMPANY_INFO_QUERY)
  } catch (error) {
    console.error('Error fetching company info:', error)
    return null
  }
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  if (!sanityClient) {
    console.warn('Sanity client not configured. Please check your environment variables.')
    return null
  }
  try {
    return await sanityClient.fetch(SITE_SETTINGS_QUERY)
  } catch (error) {
    console.error('Error fetching site settings:', error)
    return null
  }
}