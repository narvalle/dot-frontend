import { Observable } from 'rxjs'

import { Injectable } from '@angular/core'
import { BaseRepository } from '@base/domain/base.repository'
import { EntityPage } from '@definitions/entities/entity-page.definition'
import { Entity } from '@definitions/entities/entity.definition'
import { Id } from '@definitions/entities/id.definition'
import { Criteria } from '@definitions/filters/criteria.definition'
import { environment } from '@environments/environment'

@Injectable({
	providedIn: 'root',
})
export abstract class BaseApplicationService<T extends Entity, U extends EntityPage<T>> implements BaseRepository<
	T,
	U
> {
	protected abstract readonly _baseRepository: BaseRepository<T, U>

	create(entity: T): Observable<T> {
		return this._baseRepository.create(entity)
	}

	update(entity: T): Observable<T> {
		return this._baseRepository.update(entity)
	}

	delete(id: Id): Observable<T> {
		return this._baseRepository.delete(id)
	}

	fetch(criteria: Criteria = { limit: environment.paginationSize, offset: 1 }): Observable<U> {
		return this._baseRepository.fetch(criteria)
	}

	fetchById(id: Id): Observable<T> {
		return this._baseRepository.fetchById(id)
	}
}
