import { type SchemaTypeDefinition } from 'sanity'

import { blockContentType } from './blockContentType'
import { projectType } from './projectType'
import { experienceType } from './experienceType'
import { skillType } from './skillType'
import { socialType } from './socialType'
import { blogType } from './blogType'
import { profileType } from './profileType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [blockContentType, projectType, experienceType, skillType, socialType, blogType, profileType],
}

