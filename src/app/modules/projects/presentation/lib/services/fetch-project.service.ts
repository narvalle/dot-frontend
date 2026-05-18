import { inject, Injectable } from '@angular/core'
import { BaseFetchService } from '@base/presentation/lib/services/base.fetch.service'

import { Projects } from '@modules/projects/domain/project.entity'
import { ProjectStoreService } from '../stores/project.store'

@Injectable({
	providedIn: 'root',
})
export class FetchProjectService extends BaseFetchService<Projects> {
	protected override _storeService = inject(ProjectStoreService)
}
