import {defineField, defineType} from 'sanity'
import {CaseIcon} from '@sanity/icons/Case'

export const department = defineType({
  name: 'department',
  type: 'document',
  icon: CaseIcon,
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      description: 'Full name, for example "Computer Science and Engineering".',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: 'shortName',
      type: 'string',
      description: 'Used on filters and cards, for example "CSE".',
      validation: (rule) => rule.required().max(20),
    }),
    defineField({
      name: 'slug',
      title: 'Page address',
      type: 'slug',
      options: {source: 'shortName', maxLength: 40},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'sortOrder',
      type: 'number',
      description: 'Lower numbers appear first in the department filter.',
      initialValue: 100,
      validation: (rule) => rule.integer().min(0),
    }),
  ],
  orderings: [
    {title: 'Sort order', name: 'sortOrderAsc', by: [{field: 'sortOrder', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'name', subtitle: 'shortName'},
  },
})
