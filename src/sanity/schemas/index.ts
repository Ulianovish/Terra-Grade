// Export all schemas
export { service } from './service'
export { portfolioProject } from './portfolioProject'
export { companyInfo } from './companyInfo'
export { testimonial } from './testimonial'
export { siteSettings } from './siteSettings'

// Schema types array for Sanity config
export const schemaTypes = [
  service,
  portfolioProject,
  companyInfo,
  testimonial,
  siteSettings,
]