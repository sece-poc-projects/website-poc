import {defineArrayMember, defineField, defineType} from 'sanity'
import {ImagesIcon} from '@sanity/icons/Images'

export const imageGallery = defineType({
  name: 'imageGallery',
  title: 'Photo gallery',
  type: 'object',
  icon: ImagesIcon,
  description: '3 to 8 photos in a grid. The first photo shows larger.',
  fields: [
    defineField({name: 'heading', type: 'string', validation: (rule) => rule.max(80)}),
    defineField({
      name: 'images',
      title: 'Photos',
      type: 'array',
      of: [defineArrayMember({type: 'accessibleImage'})],
      options: {layout: 'grid'},
      validation: (rule) => rule.required().min(3).max(8),
    }),
  ],
  preview: {
    select: {title: 'heading', media: 'images.0'},
    prepare: ({title, media}) => ({title: title || 'Photo gallery', subtitle: 'Photo gallery', media: media ?? ImagesIcon}),
  },
})
