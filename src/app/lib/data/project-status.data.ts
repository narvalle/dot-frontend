import { ProjectStatus } from '@enums/project-status.enum'

export const ProjectStatusRecord: Record<ProjectStatus, string> = {
	[ProjectStatus.PLANNED]: 'Planificado',
	[ProjectStatus.IN_PROGRESS]: 'En Progreso',
	[ProjectStatus.PAUSED]: 'Pausado',
	[ProjectStatus.COMPLETED]: 'Completado',
}
