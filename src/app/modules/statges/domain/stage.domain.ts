import { Entity } from '@definitions/entities/entity.definition'
import { StageStatus } from '@enums/stage-status.enum'

export interface Stages extends Entity {
	name: string
	orderSequence: string
	startDate: Date
	estimatedEndDate: Date
	estimatedBudget: number
	status: StageStatus
	projectId: string
}
