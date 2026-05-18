import { StageStatus } from '@enums/stage-status.enum'

export const StageStatusRecord: Record<StageStatus, string> = {
	[StageStatus.PENDING]: 'Pendiente',
	[StageStatus.IN_PROGRESS]: 'En Progreso',
	[StageStatus.COMPLETED]: 'Completada',
}
