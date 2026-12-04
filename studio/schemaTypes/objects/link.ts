import {defineField, defineType} from 'sanity'
import {LinkIcon} from '@sanity/icons/Link'

// A button or link. Internal pages start with "/", for example "/admissions".
export const link = defineType({
  name: 'link',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({
      name: 'label',
      type: 'string',
      description: 'Say what happens, for example "Apply now" or "Download the brochure".',
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: 'href',
      title: 'Link to',
      type: 'string',
      description: 'A page on this site ("/admissions") or a full web address ("https://…").',
      validation: (rule) =>
        rule.required().custom((value) => {
          if (!value) return true
          if (value.startsWith('/') || value.startsWith('https://') || value.startsWith('mailto:'))
            return true
          return 'Start with "/", "https://" or "mailto:"'
        }),
    }),
  ],
  preview: {
    select: {title: 'label', subtitle: 'href'},
  },
})
