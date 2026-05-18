import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core'
import { Entity } from '@definitions/entities/entity.definition'
import { NestedPropertyKeys } from '@definitions/metadata/property-keys.definition'
import { DetailTitle } from '@components/form-controls/texts/detail-title/detail-title'
import { PrimaryButtonComponent } from '@components/buttons/primary-button/primary-button.component'

@Component({
	selector: 'app-data-detail',
	imports: [PrimaryButtonComponent, DetailTitle],
	template: `<div class="flex w-fit flex-col gap-3 p-3">
		<app-detail-title [title]="title()" [iconTitle]="iconTitle()"></app-detail-title>

		<div class="flex flex-col gap-1.5">
			@for (item of records(); track $index) {
				<div
					class="bg-primary-50 flex justify-between gap-4 rounded-lg px-2.5 py-1 pr-1 text-sm font-semibold shadow"
					[class]="{
						'bg-primary-700': itemSelected()?.id === item.id,
					}"
					[class.text-primary-100]="itemSelected()?.id === item.id"
					[class.text-primary-900]="itemSelected() === undefined"
					@expandVerticalInAnimation
				>
					<p class="flex flex-col justify-center">
						<span>{{ getTitleFromItem(item, itemLabelTitle()) }}</span>
						@if (itemLabelSubtitle() !== 'id') {
							<span class="text-xs font-normal">{{ getTitleFromItem(item, itemLabelSubtitle()) }}</span>
						}
					</p>
					<button
						class="bg-primary-200 text-primary-900 flex cursor-pointer items-center justify-center rounded-lg px-2.5 py-1.5"
						(click)="onitemSelected.emit(item)"
					>
						<i class="text-lg" [class]="buttonEditIcon()"></i>
						<!-- [class.i-tabler-arrows-diagonal]="itemSelected() === undefined"
							[class.i-tabler-arrows-minimize]="itemSelected()?.id === item.id" -->
					</button>
				</div>
			}
		</div>
		<div class="flex items-center justify-end gap-2">
			<app-primary-button [label]="buttonAddLabel()" icon="i-tabler-plus" (onClick)="onbuttonAddClick.emit()" />
		</div>
	</div>`,
})
export class DataDetail<TEntity extends Entity> {
	readonly title: InputSignal<string> = input.required<string>()

	readonly iconTitle: InputSignal<string> = input<string>('i-tabler-user-circle')
	readonly buttonAddLabel: InputSignal<string> = input<string>('Agregar')
	readonly buttonEditIcon: InputSignal<string> = input<string>('i-tabler-edit')
	readonly records: InputSignal<TEntity[]> = input<TEntity[]>([])
	readonly itemLabelTitle: InputSignal<NestedPropertyKeys<TEntity> | NestedPropertyKeys<TEntity>[]> = input(
		'id' as NestedPropertyKeys<TEntity> | NestedPropertyKeys<TEntity>[]
	)
	readonly itemLabelSubtitle: InputSignal<NestedPropertyKeys<TEntity> | NestedPropertyKeys<TEntity>[]> = input(
		'id' as NestedPropertyKeys<TEntity> | NestedPropertyKeys<TEntity>[]
	)

	readonly itemSelected: InputSignal<TEntity | undefined> = input()

	readonly onbuttonAddClick: OutputEmitterRef<void> = output<void>()
	readonly onitemSelected: OutputEmitterRef<TEntity> = output<TEntity>()

	getTitleFromItem(item: TEntity, label: NestedPropertyKeys<TEntity> | NestedPropertyKeys<TEntity>[]): string {
		if (Array.isArray(label)) {
			return label
				.map((path) => this.getNestedPropertyKeyValue(item, path))
				.filter(Boolean)
				.join(' ')
		}

		return this.getNestedPropertyKeyValue(item, label) ?? ''
	}

	private getNestedPropertyKeyValue<T>(obj: T, key: string) {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		return key.split('.').reduce((acc: any, part) => acc?.[part], obj)
	}
}
