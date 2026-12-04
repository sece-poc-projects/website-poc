import {defineArrayMember, defineField, defineType} from 'sanity'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'

export const richText = defineType({
  name: 'richText',
  title: 'Text',
  type: 'object',
  icon: DocumentTextIcon,
  description: 'Paragraphs, subheadings, lists and links.',
  fields: [
    defineField({name: 'heading', type: 'string', validation: (rule) => rule.max(80)}),
    defineField({
      name: 'body',
      type: 'array',
      validation: (rule) => rule.required(),
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'Subheading', value: 'h3'},
            {title: 'Quote', value: 'blockquote'},
          ],
          lists: [
            {title: 'Bullet', value: 'bullet'},
            {title: 'Numbered', value: 'number'},
          ],
          marks: {
            decorators: [
              {title: 'Strong', value: 'strong'},
              {title: 'Emphasis', value: 'em'},
            ],
            annotations: [
              defineArrayMember({
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  defineField({
                    name: 'href',
                    type: 'string',
                    validation: (rule) =>
                      rule.required().custom((v) =>
                        !v || /^(\/|https:\/\/|mailto:)/.test(v)
                          ? true
                          : 'Start with "/", "https://" or "mailto:"',
                      ),
                  }),
                ],
              }),
            ],
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'heading', body: 'body'},
    prepare: ({title, body}) => {
      const first = Array.isArray(body)
        ? body
            .find((b: {_type?: string}) => b._type === 'block')
            ?.children?.map((c: {text?: string}) => c.text)
            .join('')
        : ''
      return {title: title || first || 'Text', subtitle: 'Text'}
    },
  },
})
