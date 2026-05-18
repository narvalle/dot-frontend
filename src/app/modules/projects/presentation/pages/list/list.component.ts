import { Component, inject, OnInit, signal } from '@angular/core'
import { FetchProjectService } from '../../lib/services/fetch-project.service'
import { ProjectStoreService } from '../../lib/stores/project.store'
import { Criteria } from '@definitions/filters/criteria.definition'
import { DataTableColumn } from '@definitions/filters/column.definition'
import { DataTable } from '@components/form-controls/data/datatable/datatable'
import { DataTableMetadata } from '@definitions/metadata/datatable-metadata.definition'
import { RouterLink } from '@angular/router'
import { CellId } from '@components/form-controls/data/cells/cell-id/cell-id'
import { CellLink } from '@components/form-controls/data/cells/cell-link/cell-link'
import { ToProjectStatusPipe } from '@pipes/to-project-status'
import { CellBody } from '@components/form-controls/data/cells/cell-body/cell-body'
import { CellDateTime } from '@components/form-controls/data/cells/cell-datetime/cell-datetime'
import { CreateForm } from '../../components/create-form/create-form'
import { SuccessFormData } from '@definitions/forms/form-data.definition'
import { Projects } from '@modules/projects/domain/project.entity'
import { PostProjectService } from '../../lib/services/post-project.service'
import { ToastService } from '@services/toast/toast.service'

@Component({
	selector: 'app-list',
	imports: [DataTable, RouterLink, CellId, CellLink, ToProjectStatusPipe, CellBody, CellDateTime, CreateForm],
	template: `
		@if (entityPage() !== null) {
			<app-datatable
				[entityPage]="entityPage()!"
				[isSucceful]="isSucceful()"
				[columns]="columns"
				labelButtonCreate="Agregar nuevo proyecto"
				(oneventchange)="handleChange($event)"
				(oncreate)="canShowCreate.set(true)"
			>
				<ng-template #body let-project let-columns="columns">
					@defer {
						<tr class="cursor-pointer" [routerLink]="['/projects/detail', project.id]">
							@for (col of columns; track $index) {
								@switch (col.field) {
									@case ('id') {
										<td>
											<app-cell-id [value]="project[col.field]" />
										</td>
									}

									@case ('status') {
										<td>
											<app-cell-link
												[value]="project.status | toProjectStatus"
												severity="success"
												[canHiddeIcon]="true"
											/>
										</td>
									}

									@case ('startDate') {
										<td>
											<app-cell-datetime [value]="project[col.field]" />
										</td>
									}
									@case ('endDate') {
										<td>
											<app-cell-datetime [value]="project[col.field]" />
										</td>
									}

									@case ('updatedAt') {
										<td>
											<app-cell-datetime [value]="project[col.field]" />
										</td>
									}

									@default {
										<td>
											<app-cell-body [value]="project[col.field]" />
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
export class ProjectListComponent implements OnInit {
	private readonly _fetchService = inject(FetchProjectService)
	private readonly _postService = inject(PostProjectService)
	private readonly _storeService = inject(ProjectStoreService)
	private readonly _toastService = inject(ToastService)

	entityPage = this._storeService.entityPage
	readonly isLoading = this._storeService.isLoading
	readonly isSucceful = this._storeService.isSuccessful

	readonly canShowCreate = signal(false)

	readonly columns: DataTableColumn[] = [
		{ field: 'id', header: 'ID' },
		{ field: 'name', header: 'Nombre del proyecto' },
		{ field: 'description', header: 'Descripción' },
		{ field: 'startDate', header: 'Fecha de inicio' },
		{ field: 'endDate', header: 'Fecha de finalización' },
		{ field: 'status', header: 'Estado' },
		{ field: 'updatedAt', header: 'Última actualización' },
	]

	ngOnInit(): void {
		this.fetch()
	}

	handleChange(event: DataTableMetadata) {
		console.log(event)

		const criteria: Criteria = {
			offset: event.currentPage,
			limit: event.pageSize,
		}

		this.fetch({ ...criteria })
	}

	async onCreate(event: SuccessFormData<Projects>) {
		await this._postService.create(event.data)

		if (this.isSucceful()) {
			if (!event.canContinue) {
				this.canShowCreate.set(false)
			}

			this._toastService.success('El proyecto se ha creado exitosamente', '¡Proyecto creado!')

			this.fetch()
		}
	}

	private async fetch(criteria?: Criteria) {
		await this._fetchService.fetch({
			...criteria,
		})
	}
}
