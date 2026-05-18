import { inject, Injectable } from '@angular/core'
import { BaseApplicationService } from '@base/application/base.application.service'
import { Stages } from '../domain/stage.domain'
import { EntityPage } from '@definitions/entities/entity-page.definition'
import { StageRepository } from '../domain/stage.repository'
import { Observable } from 'rxjs'
import { StageInfraestructureService } from '../infraestructure/stage.infra'

@Injectable({
	providedIn: 'root',
})
export class StageApplicationService
	extends BaseApplicationService<Stages, EntityPage<Stages>>
	implements StageRepository
{
	protected override _baseRepository = inject(StageInfraestructureService)

	fetchByProjectId(projectId: string): Observable<Stages[]> {
		return this._baseRepository.fetchByProjectId(projectId)
	}
}
