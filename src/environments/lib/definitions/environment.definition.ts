import { EnvironmentStage } from '@environments/lib/enums/environment-stage.enum'

export interface Environment {
	stage: EnvironmentStage
	isInProduction: boolean
	apiUrl: string
	trustedDomains: string[]
	paginationSize: number
}
