import { inject, Injectable } from '@angular/core'
import { BasePostService } from '@base/presentation/lib/services/base.post.service'

import { Stages } from '@modules/statges/domain/stage.domain'
import { StageStoreService } from '../store/stage.store'

@Injectable({
	providedIn: 'root',
})
export class PostStageService extends BasePostService<Stages> {
	protected override _storeService = inject(StageStoreService)
}
