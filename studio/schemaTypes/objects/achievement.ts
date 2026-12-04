import {defineField, defineType} from 'sanity'
import {StarIcon} from '@sanity/icons/Star'

export const ACHIEVEMENT_KINDS = [
  {title: 'Award', value: 'award'},
  {title: 'Patent', value: 'patent'},
  {title: 'Publication', value: 'publication'},
  {title: 'Funded project', value: 'grant'},
] as const

export const achievement = defineType({
  name: 'achievement',
  type: 'object',
  icon: StarIcon,
  fields: [
    defineField({
      name: 'kind',
      type: 'string',
      options: {list: [...ACHIEVEMENT_KINDS], layout: 'radio', direction: 'horizontal'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      type: 'number',
      validation: (rule) => rule.required().integer().min(1970).max(2100),
    }),
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: 'detail',
      type: 'string',
      description:
        'Awarding body, journal and indexing, patent number and status, or funding agency and amount.',
      validation: (rule) => rule.max(240),
    }),
    defineField({
      name: 'link',
      type: 'url',
      description: 'Optional: DOI, patent record or news story.',
      validation: (rule) => rule.uri({scheme: ['https']}),
    }),
  ],
  preview: {
    select: {title: 'title', year: 'year', kind: 'kind'},
    prepare({title, year, kind}) {
      const label = ACHIEVEMENT_KINDS.find((k) => k.value === kind)?.title ?? 'Achievement'
      return {title: title ?? 'Untitled', subtitle: [label, year].filter(Boolean).join(', ')}
    },
  },
})
