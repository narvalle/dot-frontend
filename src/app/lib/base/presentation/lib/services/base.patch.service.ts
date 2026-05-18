import { EntityPage } from '@definitions/entities/entity-page.definition'
import { Entity } from '@definitions/entities/entity.definition'
import { BaseStoreService } from '../stores/base.store.service'
import { inject } from '@angular/core'
import { ToastService } from '@services/toast/toast.service'

export abstract class BasePatchService<T extends Entity> {
	protected abstract readonly _storeService: BaseStoreService<T, EntityPage<T>>
	protected readonly toastService: ToastService = inject(ToastService)

	async delete(id: string): Promise<void> {
		await this._storeService.delete(id)

		const httpError = this._storeService.error()
		if (httpError) {
			this.toastService.warn('Verifique su conexión a internet', '¡Error de conexión!')

			return
		}
	}
}
