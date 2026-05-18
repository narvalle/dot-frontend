import { BaseRepository } from '@base/domain/base.repository'
import { Stages } from './stage.domain'
import { EntityPage } from '@definitions/entities/entity-page.definition'
import { Observable } from 'rxjs'

export interface StageRepository extends BaseRepository<Stages, EntityPage<Stages>> {
	fetchByProjectId(projectId: string): Observable<Stages[]>
}
