import { BaseApplicationService } from '@base/application/base.application.service'
import { Projects } from '../domain/project.entity'
import { EntityPage } from '@definitions/entities/entity-page.definition'
import { inject, Injectable } from '@angular/core'
import { ProjectInfraestructureService } from '../infraestructure/project.infra'

@Injectable({
	providedIn: 'root',
})
export class ProjectApplicationService extends BaseApplicationService<Projects, EntityPage<Projects>> {
	protected override _baseRepository = inject(ProjectInfraestructureService)
}
