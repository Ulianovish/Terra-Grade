// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import sanity from '@sanity/astro';

// Check if we have valid Sanity credentials
const projectId = process.env.PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.PUBLIC_SANITY_DATASET

const hasValidCredentials = projectId && 
  dataset && 
  projectId !== 'temp1234' && 
  projectId !== 'your_project_id_here' &&
  !projectId.startsWith('temp')

// https://astro.build/config
export default defineConfig({
  site: 'https://terragrade.com',
  integrations: [
    tailwind(),
    sitemap(),
    // Only include Sanity integration if we have valid credentials
    ...(hasValidCredentials ? [sanity({
      projectId: projectId,
      dataset: dataset,
      useCdn: false,
      studioBasePath: '/admin'
    })] : [])
  ],
  output: 'static'
});
