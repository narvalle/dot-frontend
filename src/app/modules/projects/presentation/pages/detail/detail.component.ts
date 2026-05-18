import { Component, inject, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { FetchProjectService } from '../../lib/services/fetch-project.service'
import { ProjectStoreService } from '../../lib/stores/project.store'
import { PageSubtitle } from '@components/form-controls/texts/page-subtitle/page-subtitle'
import { CardDetail } from '@components/form-controls/texts/card-detail/card-detail'
import { DetailFormItem } from '@components/form-controls/texts/detail-form-item/detail-form-item'
import { ToDatetimePipe } from '@pipes/to-datetime-pipe'
import { DetailFormItemButton } from '@components/form-controls/texts/detail-form-item-button/detail-form-item-button'
import { ProjectStatus } from '@enums/project-status.enum'
import { ProjectStatusRecord } from '@data/project-status.data'
import { StageListByProjectComponent } from '@modules/statges/presentation/components/list-by-project/list-by-project'

@Component({
	selector: 'app-detail',
	imports: [
		PageSubtitle,
		CardDetail,
		DetailFormItem,
		ToDatetimePipe,
		DetailFormItemButton,
		StageListByProjectComponent,
	],
	template: `
		@let record = entity();
		<div class="flex flex-col gap-4 px-2">
			@defer (when record) {
				<app-page-subtitle [title]="'Información del proyecto: ' + record!.id" [canShowBackButton]="true">
					<code title>{{ record!.id }}</code>
				</app-page-subtitle>
			}
			<app-card-detail title="Información del proyecto">
				<div class="flex justify-between gap-6">
					<app-detail-form-item label="Nombre" [content]="record!.name"></app-detail-form-item>
					<app-detail-form-item-button
						label="Estado Actual"
						[content]="displayStatus(record!.status)"
						[isHorizontal]="true"
						[hasSeparator]="true"
						severity="info"
					></app-detail-form-item-button>
				</div>
				<app-detail-form-item label="Descripción" [content]="record!.description"></app-detail-form-item>
				<div class="flex justify-between gap-6">
					<app-detail-form-item
						label="Fecha de inicio"
						[content]="record!.startDate | toDatetime: 'dd/MM/yyyy'"
					></app-detail-form-item>
					<app-detail-form-item
						label="Fecha de finalización"
						[content]="record!.endDate | toDatetime: 'dd/MM/yyyy'"
					></app-detail-form-item>
				</div>
			</app-card-detail>
			<app-card-detail title="Etapas del proyecto">
				<app-stage-list-by-project [projectId]="record?.id!"></app-stage-list-by-project>
			</app-card-detail>
		</div>
	`,
})
export class ProjectDetailComponent implements OnInit {
	private readonly _route = inject(ActivatedRoute)

	private readonly _fetchService = inject(FetchProjectService)
	private readonly _storeService = inject(ProjectStoreService)

	readonly entity = this._storeService.entity

	ngOnInit(): void {
		this.fetch()
	}

	displayStatus(status: ProjectStatus) {
		return ProjectStatusRecord[status].toUpperCase() || 'Desconocido'
	}

	private async fetch() {
		const projectId = this._route.snapshot.params['id']

		if (projectId) {
			await this._fetchService.byId(projectId)
		}
	}
}
