import { Observable } from 'rxjs'

import { HttpClient } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { BaseRepository } from '@base/domain/base.repository'
import { EntityPage } from '@definitions/entities/entity-page.definition'
import { Entity } from '@definitions/entities/entity.definition'
import { Id } from '@definitions/entities/id.definition'
import { Criteria } from '@definitions/filters/criteria.definition'
import {
	convertObjectToQueryParamsString,
} from '@utils/convert-to/convert-to-query-params-string.util'
import { environment } from '@environments/environment'

@Injectable({
	providedIn: 'root',
})
export abstract class BaseInfrastructureService<T extends Entity, U extends EntityPage<T>> implements BaseRepository<
	T,
	U
> {
	protected abstract readonly __endpoint: string

	protected readonly __http: HttpClient = inject(HttpClient)

	create(entity: T): Observable<T> {
		return this.__http.post<T>(this.__endpoint, entity)
	}

	update(entity: T): Observable<T> {
		const url = `${this.__endpoint}/${entity.id}`

		return this.__http.patch<T>(url, entity)
	}

	delete(id: Id): Observable<T> {
		const url = `${this.__endpoint}/${id}`

		return this.__http.delete<T>(url)
	}

	fetch(criteria: Criteria): Observable<U> {
		const queryParamsString: string = convertObjectToQueryParamsString({
			limit: environment.paginationSize,
			offset: 1,
			...criteria,
		})

		const url: string = queryParamsString ? `${this.__endpoint}?${queryParamsString}` : this.__endpoint

		return this.__http.get<U>(url)
	}

	fetchById(id: Id): Observable<T> {
		const url = `${this.__endpoint}/${id}`

		return this.__http.get<T>(url)
	}
}
