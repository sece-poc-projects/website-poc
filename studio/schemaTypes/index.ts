import {department} from './documents/department'
import {faculty} from './documents/faculty'
import {page} from './documents/page'
import {accessibleImage} from './objects/accessibleImage'
import {achievement} from './objects/achievement'
import {link} from './objects/link'
import {seo} from './objects/seo'
import {cardGrid} from './sections/cardGrid'
import {cta} from './sections/cta'
import {facultyHighlight} from './sections/facultyHighlight'
import {faq} from './sections/faq'
import {hero} from './sections/hero'
import {imageGallery} from './sections/imageGallery'
import {richText} from './sections/richText'
import {stats} from './sections/stats'

export const schemaTypes = [
  // Documents
  page,
  faculty,
  department,
  // Page sections
  hero,
  richText,
  stats,
  cardGrid,
  imageGallery,
  faq,
  cta,
  facultyHighlight,
  // Shared objects
  link,
  seo,
  accessibleImage,
  achievement,
]
