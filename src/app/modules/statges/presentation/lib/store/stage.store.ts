import { inject, Injectable } from '@angular/core'
import { BaseStoreService } from '@base/presentation/lib/stores/base.store.service'
import { ApiError } from '@definitions/api/api-error.definition'
import { EntityPage } from '@definitions/entities/entity-page.definition'
import { Stages } from '@modules/statges/domain/stage.domain'
import { StageControllerService } from '@modules/statges/infraestructure/stage.controller'
import { firstValueFrom } from 'rxjs'

@Injectable({
	providedIn: 'root',
})
export class StageStoreService extends BaseStoreService<Stages, EntityPage<Stages>> {
	protected override _baseController = inject(StageControllerService)

	async fetchByProjectId(projectId: string): Promise<void> {
		this.initRequest()

		try {
			const response: Stages[] = await firstValueFrom(this._baseController.fetchByProjectId(projectId))

			this.setEntityList(response)

			this.completeRequest()
		} catch (error) {
			this.completeRequest(error as ApiError)
		}
	}
}
