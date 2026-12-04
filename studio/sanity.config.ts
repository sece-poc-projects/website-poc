import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'

export default defineConfig({
  name: 'default',
  title: 'SECE content studio',

  projectId: 'nh24j5w4',
  dataset: 'production',

  plugins: [
    structureTool({structure}),
    // GROQ playground: useful for developers, hidden from editors by Sanity roles.
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
