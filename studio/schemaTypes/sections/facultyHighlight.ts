import {defineArrayMember, defineField, defineType} from 'sanity'
import {UsersIcon} from '@sanity/icons/Users'

export const facultyHighlight = defineType({
  name: 'facultyHighlight',
  title: 'Faculty highlight',
  type: 'object',
  icon: UsersIcon,
  description: 'Show chosen faculty profiles. Their photos and titles update automatically.',
  fields: [
    defineField({name: 'heading', type: 'string', validation: (rule) => rule.max(80)}),
    defineField({
      name: 'faculty',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'faculty'}]})],
      validation: (rule) => rule.required().min(1).max(8).unique(),
    }),
  ],
  preview: {
    select: {title: 'heading', faculty: 'faculty'},
    prepare: ({title, faculty}) => ({
      title: title || 'Faculty highlight',
      subtitle: `Faculty highlight${faculty?.length ? `, ${faculty.length} people` : ''}`,
    }),
  },
})
