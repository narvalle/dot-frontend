import { Observable } from 'rxjs'

import { EntityPage } from '@definitions/entities/entity-page.definition'
import { Entity } from '@definitions/entities/entity.definition'
import { Id } from '@definitions/entities/id.definition'
import { Criteria } from '@definitions/filters/criteria.definition'

export interface BaseRepository<T extends Entity, U extends EntityPage<T>> {
	create(entity: T): Observable<T>
	update(entity: T): Observable<T>
	delete(id: Id): Observable<T>
	fetch(criteria: Criteria): Observable<U>
	fetchById(id: Id): Observable<T>
}
