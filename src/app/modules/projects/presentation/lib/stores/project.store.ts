import { inject, Injectable } from '@angular/core'
import { BaseStoreService } from '@base/presentation/lib/stores/base.store.service'
import { EntityPage } from '@definitions/entities/entity-page.definition'
import { Projects } from '@modules/projects/domain/project.entity'
import { ProjectControllerService } from '@modules/projects/infraestructure/project.controller'

@Injectable({
	providedIn: 'root',
})
export class ProjectStoreService extends BaseStoreService<Projects, EntityPage<Projects>> {
	protected override _baseController = inject(ProjectControllerService)
}
