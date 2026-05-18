import { Observable } from 'rxjs'

import { Injectable } from '@angular/core'
import { BaseApplicationService } from '@base/application/base.application.service'
import { BaseRepository } from '@base/domain/base.repository'
import { EntityPage } from '@definitions/entities/entity-page.definition'
import { Entity } from '@definitions/entities/entity.definition'
import { Id } from '@definitions/entities/id.definition'
import { Criteria } from '@definitions/filters/criteria.definition'

@Injectable({
	providedIn: 'root',
})
export abstract class BaseControllerService<T extends Entity, U extends EntityPage<T>> implements BaseRepository<T, U> {
	protected abstract readonly _application: BaseApplicationService<T, U>

	create(entity: T): Observable<T> {
		return this._application.create(entity)
	}

	update(entity: T): Observable<T> {
		return this._application.update(entity)
	}

	delete(id: Id): Observable<T> {
		return this._application.delete(id)
	}

	fetch(criteria: Criteria): Observable<U> {
		return this._application.fetch(criteria)
	}

	fetchById(id: Id): Observable<T> {
		return this._application.fetchById(id)
	}
}
