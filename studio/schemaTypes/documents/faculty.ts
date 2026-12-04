import {defineArrayMember, defineField, defineType} from 'sanity'
import {UserIcon} from '@sanity/icons/User'

export const DESIGNATIONS = [
  'Principal',
  'Dean',
  'Professor and Head',
  'Professor',
  'Associate Professor',
  'Assistant Professor',
] as const

export const faculty = defineType({
  name: 'faculty',
  type: 'document',
  icon: UserIcon,
  groups: [
    {name: 'profile', title: 'Profile', default: true},
    {name: 'bio', title: 'Biography'},
    {name: 'achievements', title: 'Achievements'},
    {name: 'contact', title: 'Contact and links'},
  ],
  fields: [
    defineField({
      name: 'headshot',
      type: 'image',
      group: 'profile',
      description:
        'JPG or PNG, at least 800 × 1000 px, plain background. Drag the hotspot onto the face so crops keep it centred.',
      options: {hotspot: true, accept: 'image/jpeg,image/png,image/webp'},
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
          description: 'Read by screen readers, for example "Portrait of Dr. A. Kumar".',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'name',
      title: 'Full name',
      type: 'string',
      group: 'profile',
      description: 'Include the title, for example "Dr. A. Kumar".',
      validation: (rule) => rule.required().max(100),
    }),
    defineField({
      name: 'slug',
      title: 'Page address',
      type: 'slug',
      group: 'profile',
      description: 'Generated from the name. The profile lives at /faculty/<page address>.',
      options: {source: 'name', maxLength: 80},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'designation',
      type: 'string',
      group: 'profile',
      options: {list: [...DESIGNATIONS]},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'department',
      type: 'reference',
      group: 'profile',
      to: [{type: 'department'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'qualifications',
      type: 'string',
      group: 'profile',
      description: 'For example "Ph.D. (Anna University), M.E., B.E."',
      validation: (rule) => rule.max(160),
    }),
    defineField({
      name: 'teachingExperienceYears',
      title: 'Teaching experience (years)',
      type: 'number',
      group: 'profile',
      validation: (rule) => rule.integer().min(0).max(60),
    }),
    defineField({
      name: 'industryExperienceYears',
      title: 'Industry experience (years)',
      type: 'number',
      group: 'profile',
      validation: (rule) => rule.integer().min(0).max(60),
    }),
    defineField({
      name: 'researchAreas',
      type: 'array',
      group: 'profile',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
      validation: (rule) => rule.max(8),
    }),
    defineField({
      name: 'sortOrder',
      type: 'number',
      group: 'profile',
      description: 'Lower numbers appear first within the department. Heads usually get 1.',
      initialValue: 100,
      validation: (rule) => rule.integer().min(0),
    }),
    defineField({
      name: 'bio',
      title: 'Biography',
      type: 'array',
      group: 'bio',
      description: 'Third person, 80 to 200 words.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{title: 'Normal', value: 'normal'}],
          lists: [{title: 'Bullet', value: 'bullet'}],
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
                    type: 'url',
                    validation: (rule) => rule.uri({scheme: ['https', 'mailto']}),
                  }),
                ],
              }),
            ],
          },
        }),
      ],
    }),
    defineField({
      name: 'coursesTaught',
      type: 'array',
      group: 'bio',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'achievements',
      type: 'array',
      group: 'achievements',
      description: 'Each item shows under its tab on the profile page, newest first.',
      of: [defineArrayMember({type: 'achievement'})],
    }),
    defineField({
      name: 'email',
      title: 'College email',
      type: 'string',
      group: 'contact',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'googleScholarUrl',
      title: 'Google Scholar',
      type: 'url',
      group: 'contact',
      validation: (rule) => rule.uri({scheme: ['https']}),
    }),
    defineField({
      name: 'orcidUrl',
      title: 'ORCID',
      type: 'url',
      group: 'contact',
      validation: (rule) => rule.uri({scheme: ['https']}),
    }),
    defineField({
      name: 'scopusUrl',
      title: 'Scopus',
      type: 'url',
      group: 'contact',
      validation: (rule) => rule.uri({scheme: ['https']}),
    }),
  ],
  orderings: [
    {title: 'Name', name: 'nameAsc', by: [{field: 'name', direction: 'asc'}]},
    {
      title: 'Department, then sort order',
      name: 'deptSort',
      by: [
        {field: 'department.sortOrder', direction: 'asc'},
        {field: 'sortOrder', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {
      title: 'name',
      designation: 'designation',
      dept: 'department.shortName',
      media: 'headshot',
    },
    prepare({title, designation, dept, media}) {
      return {
        title: title ?? 'Unnamed faculty',
        subtitle: [dept, designation].filter(Boolean).join(', '),
        media,
      }
    },
  },
})
