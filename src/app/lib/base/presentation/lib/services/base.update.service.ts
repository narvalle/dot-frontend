import { EntityPage } from '@definitions/entities/entity-page.definition'
import { Entity } from '@definitions/entities/entity.definition'
import { BaseStoreService } from '../stores/base.store.service'
import { inject } from '@angular/core'
import { ToastService } from '@services/toast/toast.service'

export abstract class BaseUpdateService<T extends Entity> {
	protected abstract readonly _storeService: BaseStoreService<T, EntityPage<T>>
	protected readonly toastService: ToastService = inject(ToastService)

	async update(entity: T): Promise<void> {
		await this._storeService.update(entity)

		const httpError = this._storeService.error()
		if (httpError) {
			this.toastService.warn('Verifique su conexión a internet', '¡Error de conexión!')

			return
		}
	}
}
