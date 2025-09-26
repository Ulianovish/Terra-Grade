import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'

// Import schemas
import { schemaTypes } from './src/sanity/schemas'

// Check if we have valid Sanity credentials
const projectId = process.env.PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.PUBLIC_SANITY_DATASET

// Only configure if we have valid credentials
const hasValidCredentials = projectId && 
  dataset && 
  projectId !== 'temp1234' && 
  projectId !== 'your_project_id_here' &&
  !projectId.startsWith('temp')

export default defineConfig({
  name: 'terra-grade',
  title: 'Terra Grade CMS',
  projectId: hasValidCredentials ? projectId! : 'temp1234',
  dataset: hasValidCredentials ? dataset! : 'production',
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
  basePath: '/admin',
})