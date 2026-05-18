import { Component, inject, input, OnInit, signal } from '@angular/core'
import { DataTableColumn } from '@definitions/filters/column.definition'
import { DataTable } from '@components/form-controls/data/datatable/datatable'
import { RouterLink } from '@angular/router'
import { CellId } from '@components/form-controls/data/cells/cell-id/cell-id'
import { CellLink } from '@components/form-controls/data/cells/cell-link/cell-link'
import { ToProjectStatusPipe } from '@pipes/to-project-status'
import { CellBody } from '@components/form-controls/data/cells/cell-body/cell-body'
import { CellDateTime } from '@components/form-controls/data/cells/cell-datetime/cell-datetime'
import { SuccessFormData } from '@definitions/forms/form-data.definition'
import { ToastService } from '@services/toast/toast.service'
import { FetchStageService } from '../../lib/services/fetch-stages.service'
import { StageStoreService } from '../../lib/store/stage.store'
import { CellCurrency } from '@components/form-controls/data/cells/cell-currency/cell-currency'
import { CreateForm } from '../create-form/create-form'
import { Stages } from '@modules/statges/domain/stage.domain'
import { PostStageService } from '../../lib/services/post-stage.service'

@Component({
	selector: 'app-stage-list-by-project',
	imports: [
		DataTable,
		RouterLink,
		CellId,
		CellLink,
		ToProjectStatusPipe,
		CellBody,
		CellDateTime,
		CellCurrency,
		CreateForm,
	],
	template: `
		@if (entityList() !== null) {
			<app-datatable
				[entityPage]="entityList()!"
				[isSucceful]="isSucceful()"
				[columns]="columns"
				labelButtonCreate="Agregar nueva etapa"
				(oncreate)="canShowCreate.set(true)"
			>
				<ng-template #body let-stage let-columns="columns">
					@defer {
						<tr class="cursor-pointer" [routerLink]="['/projects/detail', stage.id]">
							@for (col of columns; track $index) {
								@switch (col.field) {
									@case ('id') {
										<td>
											<app-cell-id [value]="stage[col.field]" />
										</td>
									}

									@case ('status') {
										<td>
											<app-cell-link
												[value]="stage.status | toProjectStatus"
												severity="success"
												[canHiddeIcon]="true"
											/>
										</td>
									}

									@case ('startDate') {
										<td>
											<app-cell-datetime [value]="stage[col.field]" />
										</td>
									}
									@case ('estimatedEndDate') {
										<td>
											<app-cell-datetime [value]="stage[col.field]" />
										</td>
									}
									@case ('estimatedBudget') {
										<td>
											<app-cell-currency [value]="stage[col.field]" />
										</td>
									}

									@case ('updatedAt') {
										<td>
											<app-cell-datetime [value]="stage[col.field]" />
										</td>
									}

									@default {
										<td>
											<app-cell-body [value]="stage[col.field]" />
										</td>
									}
								}
							}
						</tr>
					}
				</ng-template>
			</app-datatable>
		}

		<app-create-form [canShow]="canShowCreate()" (onsuccess)="onCreate($event)" (onclose)="canShowCreate.set(false)" />
	`,
})
export class StageListByProjectComponent implements OnInit {
	private readonly _fetchService = inject(FetchStageService)
	private readonly _postService = inject(PostStageService)
	private readonly _storeService = inject(StageStoreService)
	private readonly _toastService = inject(ToastService)

	readonly projectId = input.required<string>()

	entityList = this._storeService.entityList
	readonly isLoading = this._storeService.isLoading
	readonly isSucceful = this._storeService.isSuccessful

	readonly canShowCreate = signal(false)

	readonly columns: DataTableColumn[] = [
		{ field: 'id', header: 'ID' },
		{ field: 'name', header: 'Nombre del proyecto' },
		{ field: 'orderSequence', header: 'Orden' },
		{ field: 'startDate', header: 'Fecha de inicio' },
		{ field: 'estimatedEndDate', header: 'Fecha de finalización estimado' },
		{ field: 'estimatedBudget', header: 'Presupuesto asignado' },
		{ field: 'status', header: 'Estado' },
		{ field: 'updatedAt', header: 'Última actualización' },
	]

	ngOnInit(): void {
		this.fetch()
	}

	async onCreate(event: SuccessFormData<Stages>) {
		await this._postService.create({ ...event.data, projectId: this.projectId() })

		if (this.isSucceful()) {
			if (!event.canContinue) {
				this.canShowCreate.set(false)
			}

			this._toastService.success('El a agregado una nueva etapa', '¡Etapa!')

			this.fetch()
		}
	}

	private async fetch() {
		await this._fetchService.fetchByProjectId(this.projectId())
	}
}
