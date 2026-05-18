import { inject, Injectable } from '@angular/core'

import { Projects } from '@modules/projects/domain/project.entity'
import { ProjectStoreService } from '../stores/project.store'
import { BasePostService } from '@base/presentation/lib/services/base.post.service'

@Injectable({
	providedIn: 'root',
})
export class PostProjectService extends BasePostService<Projects> {
	protected override readonly _storeService = inject(ProjectStoreService)
}
