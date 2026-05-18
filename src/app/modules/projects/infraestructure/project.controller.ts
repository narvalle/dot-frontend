import { BaseControllerService } from '@base/infrastructure/base.controller.service'
import { Projects } from '../domain/project.entity'
import { EntityPage } from '@definitions/entities/entity-page.definition'
import { inject, Injectable } from '@angular/core'
import { ProjectApplicationService } from '../application/project.app'

@Injectable({
	providedIn: 'root',
})
export class ProjectControllerService extends BaseControllerService<Projects, EntityPage<Projects>> {
	protected override _application = inject(ProjectApplicationService)
}
