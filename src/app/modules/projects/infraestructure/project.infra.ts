import { BaseInfrastructureService } from '@base/infrastructure/base.infrastructure.service'
import { Projects } from '../domain/project.entity'
import { EntityPage } from '@definitions/entities/entity-page.definition'
import { Injectable } from '@angular/core'
import { environment } from '@environments/environment'

@Injectable({
	providedIn: 'root',
})
export class ProjectInfraestructureService extends BaseInfrastructureService<Projects, EntityPage<Projects>> {
	protected override __endpoint = `${environment.apiUrl}/projects`
}
