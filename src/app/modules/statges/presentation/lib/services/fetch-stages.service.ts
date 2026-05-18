import { inject, Injectable } from '@angular/core'
import { BaseFetchService } from '@base/presentation/lib/services/base.fetch.service'
import { Stages } from '@modules/statges/domain/stage.domain'
import { StageStoreService } from '../store/stage.store'

@Injectable({
	providedIn: 'root',
})
export class FetchStageService extends BaseFetchService<Stages> {
	protected override _storeService = inject(StageStoreService)

	async fetchByProjectId(projectId: string): Promise<void> {
		await this._storeService.fetchByProjectId(projectId)

		const httpError = this._storeService.error()
		if (httpError) {
			this.toastService.warn('Verifique su conexión a internet', '¡Error de conexión!')

			return
		}
	}
}
