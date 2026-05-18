import { Injectable, Signal } from '@angular/core'
import { EntityPage } from '@definitions/entities/entity-page.definition'
import { Entity } from '@definitions/entities/entity.definition'
import { Criteria } from '@definitions/filters/criteria.definition'
import { patchState, signalState, SignalState } from '@ngrx/signals'
import { RequestStatusFeatureService } from '@stores/features/request-status/request-status.feature.service'

interface StoreState<T extends Entity, U extends EntityPage<T>> {
	entityPage: U | null
	entityList: T[] | null
	entity: T | null
	criteria: Criteria | null
}

@Injectable({
	providedIn: 'root',
})
export class StoreStateFeatureService<T extends Entity, U extends EntityPage<T>> extends RequestStatusFeatureService {
	private readonly initialStoreState: StoreState<T, U> = {
		entityPage: null,
		entityList: null,
		entity: null,
		criteria: null,
	}

	private readonly storeState: SignalState<StoreState<T, U>> = signalState<StoreState<T, U>>(this.initialStoreState)

	get entityPage(): Signal<U | null> {
		return this.storeState.entityPage
	}

	get entityList(): Signal<T[] | null> {
		return this.storeState.entityList
	}

	get entity(): Signal<T | null> {
		return this.storeState.entity
	}

	get criteria(): Signal<Criteria | null> {
		return this.storeState.criteria
	}

	protected setEntityPage(entityPage: U): void {
		patchState(this.storeState, { entityPage })
	}

	protected setEntityList(entityList: T[]): void {
		patchState(this.storeState, { entityList })
	}

	protected setEntity(entity: T): void {
		patchState(this.storeState, { entity })
	}

	protected setCriteria(criteria: Criteria): void {
		patchState(this.storeState, { criteria })
	}

	protected resetStoreState(): void {
		patchState(this.storeState, this.initialStoreState)
	}
}
