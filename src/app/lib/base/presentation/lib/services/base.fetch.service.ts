import { EntityPage } from '@definitions/entities/entity-page.definition'
import { Entity } from '@definitions/entities/entity.definition'
import { BaseStoreService } from '../stores/base.store.service'
import { inject } from '@angular/core'
import { ToastService } from '@services/toast/toast.service'
import { Criteria } from '@definitions/filters/criteria.definition'

export abstract class BaseFetchService<T extends Entity> {
	protected abstract readonly _storeService: BaseStoreService<T, EntityPage<T>>
	protected readonly toastService: ToastService = inject(ToastService)

	async fetch(criteria: Criteria): Promise<void> {
		await this._storeService.fetch(criteria)

		const httpError = this._storeService.error()
		if (httpError) {
			this.toastService.warn('Verifique su conexión a internet', '¡Error de conexión!')

			return
		}
	}

	async byId(id: string): Promise<void> {
		await this._storeService.fetchById(id)

		const httpError = this._storeService.error()

		if (httpError) {
			this.toastService.warn('Verifique su conexión a internet', '¡Error de conexión!')

			return
		}
	}
}
