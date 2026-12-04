import {defineField, defineType} from 'sanity'
import {ImageIcon} from '@sanity/icons/Image'

// Image with required alt text and optional caption, used inside sections.
export const accessibleImage = defineType({
  name: 'accessibleImage',
  title: 'Image',
  type: 'image',
  icon: ImageIcon,
  options: {hotspot: true, accept: 'image/jpeg,image/png,image/webp,image/svg+xml'},
  fields: [
    defineField({
      name: 'alt',
      title: 'Alternative text',
      type: 'string',
      description: 'Describe the photo for people using screen readers.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'caption',
      type: 'string',
      validation: (rule) => rule.max(140),
    }),
  ],
})
