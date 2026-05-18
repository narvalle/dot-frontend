import { Environment } from '@environments/lib/definitions/environment.definition'
import { EnvironmentStage } from '@environments/lib/enums/environment-stage.enum'

export const environment: Environment = {
	stage: EnvironmentStage.DEVELOPMENT,
	isInProduction: false,
	apiUrl: 'http://localhost:8080',
	trustedDomains: ['localhost'],
	paginationSize: 10,
}
