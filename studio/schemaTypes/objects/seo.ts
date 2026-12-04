import {defineField, defineType} from 'sanity'

// Optional overrides. The website falls back to the page title and first section when empty.
export const seo = defineType({
  name: 'seo',
  title: 'Search and sharing',
  type: 'object',
  options: {collapsible: true, collapsed: true},
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      description: 'Shown in Google and browser tabs. Leave empty to use the page title.',
      validation: (rule) => rule.max(60).warning('Google cuts titles after about 60 characters.'),
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 3,
      description: 'One or two sentences shown under the title in Google and AI search results.',
      validation: (rule) =>
        rule.max(160).warning('Google cuts descriptions after about 160 characters.'),
    }),
    defineField({
      name: 'image',
      title: 'Share image',
      type: 'image',
      description: 'Shown when the page is shared on WhatsApp, LinkedIn and others. 1200 × 630 px.',
      options: {hotspot: true},
    }),
    defineField({
      name: 'noIndex',
      title: 'Hide from search engines',
      type: 'boolean',
      initialValue: false,
    }),
  ],
})
