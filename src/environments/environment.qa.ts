import { Environment } from '@environments/lib/definitions/environment.definition'
import { EnvironmentStage } from '@environments/lib/enums/environment-stage.enum'

export const environment: Environment = {
	stage: EnvironmentStage.QA,
	isInProduction: false,
	apiUrl: 'http://localhost:3001/api',
	trustedDomains: ['localhost'],
	paginationSize: 10,
}
