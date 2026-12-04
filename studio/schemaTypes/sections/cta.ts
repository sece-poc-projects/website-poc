import {defineArrayMember, defineField, defineType} from 'sanity'
import {LaunchIcon} from '@sanity/icons/Launch'

export const cta = defineType({
  name: 'cta',
  title: 'Call to action band',
  type: 'object',
  icon: LaunchIcon,
  description: 'A coloured band asking visitors to do one thing, like apply or book a visit.',
  fields: [
    defineField({name: 'heading', type: 'string', validation: (rule) => rule.required().max(80)}),
    defineField({name: 'body', type: 'text', rows: 2, validation: (rule) => rule.max(200)}),
    defineField({
      name: 'buttons',
      type: 'array',
      of: [defineArrayMember({type: 'link'})],
      validation: (rule) => rule.required().min(1).max(3),
    }),
    defineField({
      name: 'tone',
      title: 'Colour',
      type: 'string',
      options: {
        list: [
          {title: 'Marigold', value: 'marigold'},
          {title: 'Indigo', value: 'indigo'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'marigold',
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title: title || 'Untitled', subtitle: 'Call to action band'}),
  },
})
