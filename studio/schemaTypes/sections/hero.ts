import {defineArrayMember, defineField, defineType} from 'sanity'
import {RocketIcon} from '@sanity/icons/Rocket'

export const hero = defineType({
  name: 'hero',
  title: 'Hero',
  type: 'object',
  icon: RocketIcon,
  description: 'Big heading at the top of a page, with optional photo and buttons.',
  fields: [
    defineField({
      name: 'heading',
      type: 'string',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: 'intro',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(300),
    }),
    defineField({name: 'image', type: 'accessibleImage'}),
    defineField({
      name: 'buttons',
      type: 'array',
      of: [defineArrayMember({type: 'link'})],
      validation: (rule) => rule.max(2),
    }),
  ],
  preview: {
    select: {title: 'heading', media: 'image'},
    prepare: ({title, media}) => ({title: title || 'Untitled', subtitle: 'Hero', media: media ?? RocketIcon}),
  },
})
