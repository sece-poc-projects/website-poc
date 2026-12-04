import {defineArrayMember, defineField, defineType} from 'sanity'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'

export const faq = defineType({
  name: 'faq',
  title: 'Questions and answers',
  type: 'object',
  icon: HelpCircleIcon,
  description:
    'Common questions. Also sent to Google and AI search as FAQ data, so write full answers.',
  fields: [
    defineField({
      name: 'heading',
      type: 'string',
      initialValue: 'Frequently asked questions',
      validation: (rule) => rule.max(80),
    }),
    defineField({
      name: 'items',
      title: 'Questions',
      type: 'array',
      validation: (rule) => rule.required().min(1).max(15),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'faqItem',
          fields: [
            defineField({name: 'question', type: 'string', validation: (rule) => rule.required().max(160)}),
            defineField({
              name: 'answer',
              type: 'text',
              rows: 4,
              validation: (rule) => rule.required().max(800),
            }),
          ],
          preview: {select: {title: 'question', subtitle: 'answer'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'heading', items: 'items'},
    prepare: ({title, items}) => ({
      title: title || 'Questions and answers',
      subtitle: `Questions and answers${items?.length ? `, ${items.length}` : ''}`,
    }),
  },
})
