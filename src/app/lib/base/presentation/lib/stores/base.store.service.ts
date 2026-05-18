import { firstValueFrom } from 'rxjs'

import { Injectable } from '@angular/core'
import { BaseControllerService } from '@base/infrastructure/base.controller.service'
import { ApiError } from '@definitions/api/api-error.definition'
import { EntityPage } from '@definitions/entities/entity-page.definition'
import { Entity } from '@definitions/entities/entity.definition'
import { Id } from '@definitions/entities/id.definition'
import { Criteria } from '@definitions/filters/criteria.definition'
import { StoreStateFeatureService } from '@stores/features/store-state/store-state.feature.service'

@Injectable({
	providedIn: 'root',
})
export abstract class BaseStoreService<T extends Entity, U extends EntityPage<T>> extends StoreStateFeatureService<
	T,
	U
> {
	protected abstract readonly _baseController: BaseControllerService<T, U>

	async create(entity: T): Promise<void> {
		this.initRequest()

		try {
			const response: T = await firstValueFrom(this._baseController.create(entity))

			// Returns to the first page
			this.setCriteria({ offset: 1 })
			this.setEntity(response)
			this.completeRequest()
		} catch (error) {
			this.completeRequest(error as ApiError)
		}
	}

	async update(entity: T): Promise<void> {
		this.initRequest()

		try {
			const response: T = await firstValueFrom(this._baseController.update(entity))

			this.setEntity(response)
			this.completeRequest()
		} catch (error) {
			this.completeRequest(error as ApiError)
		}
	}

	async delete(id: Id): Promise<void> {
		this.initRequest()

		try {
			const response: T = await firstValueFrom(this._baseController.delete(id))

			this.setEntity(response)
			this.completeRequest()
		} catch (error) {
			this.completeRequest(error as ApiError)
		}
	}

	async fetch(criteria: Criteria): Promise<void> {
		this.initRequest()

		try {
			const response: U = await firstValueFrom(this._baseController.fetch(criteria))

			this.setEntityPage(response)

			this.completeRequest()
		} catch (error) {
			this.completeRequest(error as ApiError)
		}
	}

	async fetchById(id: Id): Promise<void> {
		this.initRequest()

		try {
			const response: T = await firstValueFrom(this._baseController.fetchById(id))

			this.setEntity(response)
			this.completeRequest()
		} catch (error) {
			this.completeRequest(error as ApiError)
		}
	}

	dispose() {
		this.resetStoreState()
	}
}
