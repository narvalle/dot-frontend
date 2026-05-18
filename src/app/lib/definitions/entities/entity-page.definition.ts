import { Entity } from '@definitions/entities/entity.definition'
import { Metadata } from '@definitions/metadata/metadata.definition'

export interface EntityPage<T extends Entity> {
	data: T[]
	metadata: Metadata
}
