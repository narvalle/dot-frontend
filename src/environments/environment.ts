import { Environment } from '@environments/lib/definitions/environment.definition'
import { EnvironmentStage } from '@environments/lib/enums/environment-stage.enum'

export const environment: Environment = {
	stage: EnvironmentStage.PRODUCTION,
	isInProduction: true,
	apiUrl: 'http://localhost:8080',
	trustedDomains: ['http://localhost:8080'],
	paginationSize: 10,
}
