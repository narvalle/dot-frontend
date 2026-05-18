import { Entity } from '@definitions/entities/entity.definition'
import { ProjectStatus } from '@enums/project-status.enum'

export interface Projects extends Entity {
	name: string
	description: string
	startDate: Date
	endDate: Date
	status: ProjectStatus
}
