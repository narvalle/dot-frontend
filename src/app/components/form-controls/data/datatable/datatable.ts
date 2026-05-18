import {
	Component,
	computed,
	ContentChild,
	input,
	InputSignal,
	output,
	OutputEmitterRef,
	signal,
	TemplateRef,
	WritableSignal,
} from '@angular/core'
import { FormsModule } from '@angular/forms'

import { Entity } from '@definitions/entities/entity.definition'
import { DataTableColumn } from '@definitions/filters/column.definition'
import { environment } from '@environments/environment'
import { TableLazyLoadEvent, TableModule } from 'primeng/table'
import { DataTableMetadata } from '@definitions/metadata/datatable-metadata.definition'
import { NgTemplateOutlet } from '@angular/common'
import { EntityPage } from '@definitions/entities/entity-page.definition'
import { InfoButtonComponent } from '@components/buttons/info-button/info-button.component'

@Component({
	selector: 'app-datatable',
	imports: [TableModule, FormsModule, NgTemplateOutlet, InfoButtonComponent],
	template: ` <p-table
		#dt
		[value]="dataRecords() || []"
		[columns]="columns()"
		[stripedRows]="true"
		[paginator]="!canHiddenControls()"
		[first]="(currentPage() - 1) * pageSize()"
		[rows]="pageSize()"
		[rowsPerPageOptions]="[1, 3, 5, 10, 15, 20]"
		[totalRecords]="totalRecords()"
		[showCurrentPageReport]="true"
		currentPageReportTemplate="Mostrando {first} - {last} de {{ totalRecords() }} registros"
		[tableStyle]="{ 'min-width': '50rem', width: '100%', 'table-layout': 'fixed' }"
		style="rounded-3xl"
		[scrollable]="true"
		[resizableColumns]="true"
		scrollHeight="flex"
		[lazy]="true"
		(onLazyLoad)="handleChange($event)"
	>
		@defer {
			@if (!canHiddenControls()) {
				<ng-template #caption>
					<div class="flex w-full flex-col justify-end gap-4">
						<div class="flex items-center gap-4">
							@if (labelButtonCreate()) {
								<app-info-button
									[label]="labelButtonCreate()!"
									icon="i-tabler-plus"
									(onclick)="oncreate.emit()"
								></app-info-button>
							}
						</div>
					</div>
				</ng-template>
			}
		}
		<ng-template #header let-colums>
			<tr>
				@for (item of colums; track $index) {
					<th>{{ item.header }}</th>
				}
			</tr>
		</ng-template>

		<ng-template pTemplate="body" let-rowData let-columns="columns">
			<ng-container *ngTemplateOutlet="bodyTemplate; context: { $implicit: rowData, columns: columns }"></ng-container>
		</ng-template>
	</p-table>`,
})
export class DataTable<TEntity extends Entity> {
	@ContentChild('body', { static: false })
	bodyTemplate?: TemplateRef<{ $implicit: TEntity; columns: DataTableColumn[] }>

	readonly entityPage: InputSignal<EntityPage<TEntity> | TEntity[]> = input.required()

	readonly columns: InputSignal<DataTableColumn[]> = input.required()

	readonly isSucceful: InputSignal<boolean> = input(false)
	readonly canShowHidden: InputSignal<boolean> = input(true)
	readonly canHiddenControls: InputSignal<boolean> = input(false)
	readonly labelButtonCreate: InputSignal<string | null> = input<string | null>(null)
	readonly minLengthSearch: InputSignal<number> = input<number>(2)

	readonly oneventchange: OutputEmitterRef<DataTableMetadata> = output<DataTableMetadata>()
	readonly oncreate: OutputEmitterRef<void> = output<void>()
	readonly onshowHidden: OutputEmitterRef<boolean> = output<boolean>()

	readonly pageSize: WritableSignal<number> = signal(environment.paginationSize ?? 15)
	readonly currentPage: WritableSignal<number> = signal(1)

	readonly totalRecords = computed(() => {
		const entityPage = this.entityPage()

		if (this.isEntityPage(entityPage)) {
			return (entityPage as EntityPage<TEntity>)!.metadata.count || 0
		}

		return 0
	})

	readonly dataRecords = computed(() => {
		const entityPage = this.entityPage()

		if (this.isEntityPage(entityPage)) {
			return (entityPage as EntityPage<TEntity>).data
		}

		return entityPage as TEntity[]
	})

	handleChange(event: TableLazyLoadEvent) {
		const first = event.first ?? 0
		const rows = event.rows ?? this.pageSize()

		// Valida que rows sea un número razonable
		if (rows !== this.pageSize()) {
			this.pageSize.set(rows)

			this.oneventchange.emit({
				pageSize: this.pageSize(),
				currentPage: this.currentPage(),
			})

			return
		}

		const page = first / rows + 1

		if (page === this.currentPage()) {
			return
		}

		this.currentPage.set(page)

		this.fetch()
	}

	fetch() {
		this.oneventchange.emit({
			pageSize: this.pageSize(),
			currentPage: this.currentPage(),
		})
	}

	private isEntityPage(value: EntityPage<TEntity> | TEntity[]): value is EntityPage<TEntity> {
		return (
			typeof value === 'object' &&
			value !== null &&
			'data' in value &&
			'metadata' in value &&
			Array.isArray((value as EntityPage<TEntity>).data)
		)
	}
}
