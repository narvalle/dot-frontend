import { Component, inject, Signal } from '@angular/core'
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms'
import { DialogModule } from 'primeng/dialog'
import { TextInputComponent } from '@components/form-controls/inputs/text-input/text-input.component'

import { TextareaInput } from '@components/form-controls/inputs/textarea-input/textarea-input'
import { FormModal } from '@components/modals/form-modal/form-modal'
import { CreateFormBase } from '@components/form-controls/bases/create-form.base'
import { ProjectStoreService } from '../../lib/stores/project.store'
import { Projects } from '@modules/projects/domain/project.entity'
import { DateInput } from '@components/form-controls/inputs/date-input/date-input'
import { ProjectStatus } from '@enums/project-status.enum'
import { ProjectStatusRecord } from '@data/project-status.data'
import { SelectButton } from 'primeng/selectbutton'
import { FormControlWrapperComponent } from '@components/wrappers/forms/form-control-wrapper/form-control-wrapper.component'

@Component({
	selector: 'app-create-form',
	imports: [
		DialogModule,
		SelectButton,
		ReactiveFormsModule,
		TextInputComponent,
		TextareaInput,
		FormModal,
		FormsModule,
		DateInput,
		FormControlWrapperComponent,
	],
	template: `
		<app-form-modal
			[form]="form"
			header="Registrar un nuevo proyecto"
			[canShow]="canShow()"
			[isLoading]="isLoading()"
			(onclose)="onCloseDialog()"
			(onsuccess)="onSubmit()"
			description="Ingresa los datos necesarios para registrar el nuevo proyecto."
		>
			<app-text-input id="name" [control]="form.controls.name" label="Nombre" [minLenth]="2" [maxLenth]="100" />
			<app-textarea-input
				id="description"
				[control]="form.controls.description"
				label="Descripción"
				[minLenth]="20"
				[maxLenth]="200"
				[rows]="4"
			/>
			<app-date-input id="startDate" [control]="form.controls.startDate" label="Fecha de inicio" />
			<app-date-input id="endDate" [control]="form.controls.endDate" label="Fecha de finalización" />
			<app-form-control-wrapper>
				<label for="status" class="text-primary-800 text-sm font-semibold">Estado</label>
				<p-selectbutton
					id="stockDetail"
					[options]="options"
					optionValue="value"
					size="small"
					class="gap-2"
					(onChange)="onchangeSelect($event.value)"
				>
					<ng-template #item let-item>
						<div class="flex items-center justify-center gap-2">
							<span class="font-mono font-bold">{{ item.display }}</span>
						</div>
					</ng-template>
				</p-selectbutton>
			</app-form-control-wrapper>
		</app-form-modal>
	`,
})
export class CreateForm extends CreateFormBase<Projects> {
	protected override __storeService = inject(ProjectStoreService)

	protected override form = this.formBuilder.group({
		name: ['', [Validators.required, Validators.maxLength(100)]],
		description: ['', [Validators.required, Validators.maxLength(200)]],
		startDate: new FormControl<Date | null>(null, {
			nonNullable: false,
			validators: [Validators.required],
		}),
		endDate: new FormControl<Date | null>(null, {
			nonNullable: false,
			validators: [Validators.required],
		}),
		status: new FormControl<ProjectStatus | null>(null, {
			nonNullable: false,
			validators: [Validators.required],
		}),
	})

	readonly options = Object.entries(ProjectStatusRecord).map(([key, value]) => ({
		display: value,
		value: key as ProjectStatus,
	}))

	readonly isSucceful: Signal<boolean> = this.__storeService.isSuccessful
	readonly isLoading: Signal<boolean> = this.__storeService.isLoading

	onchangeSelect(value: ProjectStatus) {
		this.form.controls.status.setValue(value)
	}

	protected override FormValue(): Projects {
		return {
			name: this.form.controls.name.value,
			description: this.form.controls.description.value,
			startDate: this.form.controls.startDate.value,
			endDate: this.form.controls.endDate.value,
			status: this.form.controls.status.value,
		} as Projects
	}
}
