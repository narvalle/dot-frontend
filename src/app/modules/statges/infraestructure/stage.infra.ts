import { Injectable } from '@angular/core'
import { BaseInfrastructureService } from '@base/infrastructure/base.infrastructure.service'
import { Stages } from '../domain/stage.domain'
import { EntityPage } from '@definitions/entities/entity-page.definition'
import { environment } from '@environments/environment'
import { StageRepository } from '../domain/stage.repository'
import { Observable } from 'rxjs'

@Injectable({
	providedIn: 'root',
})
export class StageInfraestructureService
	extends BaseInfrastructureService<Stages, EntityPage<Stages>>
	implements StageRepository
{
	protected override __endpoint = `${environment.apiUrl}/stages`

	fetchByProjectId(projectId: string): Observable<Stages[]> {
		const url = `${this.__endpoint}/project/${projectId}`
		return this.__http.get<Stages[]>(url)
	}
}
