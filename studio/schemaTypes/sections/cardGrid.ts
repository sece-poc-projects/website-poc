import {defineArrayMember, defineField, defineType} from 'sanity'
import {ThLargeIcon} from '@sanity/icons/ThLarge'

export const cardGrid = defineType({
  name: 'cardGrid',
  title: 'Cards',
  type: 'object',
  icon: ThLargeIcon,
  description: 'A grid of 2 to 9 items, each with optional photo and link.',
  fields: [
    defineField({name: 'heading', type: 'string', validation: (rule) => rule.max(80)}),
    defineField({name: 'intro', type: 'text', rows: 2, validation: (rule) => rule.max(240)}),
    defineField({
      name: 'cards',
      type: 'array',
      validation: (rule) => rule.required().min(2).max(9),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'card',
          fields: [
            defineField({name: 'image', type: 'accessibleImage'}),
            defineField({name: 'title', type: 'string', validation: (rule) => rule.required().max(80)}),
            defineField({name: 'body', type: 'text', rows: 3, validation: (rule) => rule.max(240)}),
            defineField({name: 'link', type: 'link'}),
          ],
          preview: {select: {title: 'title', subtitle: 'body', media: 'image'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'heading', cards: 'cards'},
    prepare: ({title, cards}) => ({
      title: title || (cards?.length ? `${cards.length} cards` : 'Cards'),
      subtitle: 'Cards',
    }),
  },
})
