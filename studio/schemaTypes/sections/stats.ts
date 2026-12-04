import {defineArrayMember, defineField, defineType} from 'sanity'
import {ChartUpwardIcon} from '@sanity/icons/ChartUpward'

export const stats = defineType({
  name: 'stats',
  title: 'Key figures',
  type: 'object',
  icon: ChartUpwardIcon,
  description: '2 to 4 figures, such as placement rate or number of programmes.',
  fields: [
    defineField({name: 'heading', type: 'string', validation: (rule) => rule.max(80)}),
    defineField({
      name: 'items',
      title: 'Figures',
      type: 'array',
      validation: (rule) => rule.required().min(2).max(4),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'stat',
          fields: [
            defineField({
              name: 'value',
              type: 'string',
              description: 'For example "94%" or "₹12 LPA".',
              validation: (rule) => rule.required().max(12),
            }),
            defineField({
              name: 'label',
              type: 'string',
              description: 'Say what it measures and when, for example "Students placed, batch of 2026".',
              validation: (rule) => rule.required().max(80),
            }),
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        }),
      ],
    }),
    defineField({
      name: 'source',
      type: 'string',
      description: 'Optional note on where the figures come from, shown in small text.',
      validation: (rule) => rule.max(140),
    }),
  ],
  preview: {
    select: {title: 'heading', items: 'items'},
    prepare: ({title, items}) => ({
      title: title || (items?.length ? `${items.length} figures` : 'Key figures'),
      subtitle: 'Key figures',
    }),
  },
})
