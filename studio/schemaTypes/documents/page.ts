import {defineArrayMember, defineField, defineType} from 'sanity'
import {DocumentIcon} from '@sanity/icons/Document'

// Sections editors can add to a page. Keep this list short: each one is designed and
// built on the website, so a new type needs a developer.
export const PAGE_SECTIONS = [
  'hero',
  'richText',
  'stats',
  'cardGrid',
  'imageGallery',
  'faq',
  'cta',
  'facultyHighlight',
] as const

const RESERVED = ['faculty', 'studio', 'api', 'images', 'robots.txt', 'sitemap.xml']

export const page = defineType({
  name: 'page',
  type: 'document',
  icon: DocumentIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'settings', title: 'Settings'},
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'content',
      description: 'The page name, shown in the browser tab and the breadcrumb.',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: 'slug',
      title: 'Page address',
      type: 'slug',
      group: 'settings',
      description:
        'The page lives at sece.ac.in/<page address>. Use "/" between words for sub-pages, for example "admissions/fees".',
      options: {
        source: 'title',
        maxLength: 96,
        slugify: (input) =>
          input
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9/]+/g, '-')
            .replace(/^-+|-+$/g, ''),
      },
      validation: (rule) =>
        rule.required().custom((value) => {
          const v = value?.current
          if (!v) return true
          if (!/^[a-z0-9]+(?:[-/][a-z0-9]+)*$/.test(v))
            return 'Use lower-case letters, numbers, "-" and "/" only'
          if (RESERVED.includes(v.split('/')[0])) return `"${v.split('/')[0]}" is used by the website`
          return true
        }),
    }),
    defineField({
      name: 'template',
      type: 'string',
      group: 'settings',
      description:
        'Standard shows the page title and breadcrumb above the sections. Landing starts straight with the first section (use a Hero first).',
      options: {
        list: [
          {title: 'Standard', value: 'standard'},
          {title: 'Landing', value: 'landing'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'standard',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'intro',
      type: 'text',
      rows: 2,
      group: 'content',
      description: 'Standard template only: one line under the page title.',
      hidden: ({document}) => document?.template === 'landing',
      validation: (rule) => rule.max(240),
    }),
    defineField({
      name: 'sections',
      type: 'array',
      group: 'content',
      of: PAGE_SECTIONS.map((type) => defineArrayMember({type})),
      options: {insertMenu: {views: [{name: 'list'}]}},
    }),
    defineField({name: 'seo', type: 'seo', group: 'settings'}),
  ],
  preview: {
    select: {title: 'title', slug: 'slug.current', template: 'template'},
    prepare: ({title, slug, template}) => ({
      title: title || 'Untitled page',
      subtitle: `/${slug ?? ''}${template === 'landing' ? ', landing' : ''}`,
    }),
  },
})
