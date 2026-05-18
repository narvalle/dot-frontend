import { inject, Injectable } from '@angular/core'
import { BaseControllerService } from '@base/infrastructure/base.controller.service'
import { Stages } from '../domain/stage.domain'
import { EntityPage } from '@definitions/entities/entity-page.definition'
import { StageRepository } from '../domain/stage.repository'
import { Observable } from 'rxjs'
import { StageApplicationService } from '../application/stage.app'

@Injectable({
	providedIn: 'root',
})
export class StageControllerService
	extends BaseControllerService<Stages, EntityPage<Stages>>
	implements StageRepository
{
	protected override _application = inject(StageApplicationService)

	fetchByProjectId(projectId: string): Observable<Stages[]> {
		return this._application.fetchByProjectId(projectId)
	}
}
