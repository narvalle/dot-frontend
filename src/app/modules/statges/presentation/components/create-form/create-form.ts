import { Component, inject, Signal } from '@angular/core'
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms'
import { DialogModule } from 'primeng/dialog'
import { TextInputComponent } from '@components/form-controls/inputs/text-input/text-input.component'

import { FormModal } from '@components/modals/form-modal/form-modal'
import { CreateFormBase } from '@components/form-controls/bases/create-form.base'
import { DateInput } from '@components/form-controls/inputs/date-input/date-input'
import { SelectButton } from 'primeng/selectbutton'
import { FormControlWrapperComponent } from '@components/wrappers/forms/form-control-wrapper/form-control-wrapper.component'
import { Stages } from '@modules/statges/domain/stage.domain'
import { StageStoreService } from '../../lib/store/stage.store'
import { StageStatus } from '@enums/stage-status.enum'
import { StageStatusRecord } from '@data/stage-status.data'
import { NumberInputComponent } from '@components/form-controls/inputs/number-input/number-input.component'

@Component({
	selector: 'app-create-form',
	imports: [
		DialogModule,
		SelectButton,
		ReactiveFormsModule,
		TextInputComponent,
		FormModal,
		FormsModule,
		DateInput,
		FormControlWrapperComponent,
		NumberInputComponent,
	],
	template: `
		<app-form-modal
			[form]="form"
			header="Registrar nueva etapa"
			[canShow]="canShow()"
			[isLoading]="isLoading()"
			(onclose)="onCloseDialog()"
			(onsuccess)="onSubmit()"
			description="Ingresa los datos necesarios para registrar una nueva etapa al proyecto."
		>
			<app-text-input id="name" [control]="form.controls.name" label="Nombre" [minLenth]="2" [maxLenth]="100" />

			<app-date-input id="startDate" [control]="form.controls.startDate" label="Fecha de inicio" />
			<app-date-input
				id="estimatedEndDate"
				[control]="form.controls.estimatedEndDate"
				label="Fecha estimada de finalización"
			/>
			<app-number-input
				id="estimatedBudget"
				[control]="form.controls.estimatedBudget"
				label="Presupuesto estimado"
				mode="currency"
			/>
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
export class CreateForm extends CreateFormBase<Stages> {
	protected override __storeService = inject(StageStoreService)

	protected override form = this.formBuilder.group({
		name: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
		startDate: new FormControl<Date | null>(null, {
			nonNullable: false,
			validators: [Validators.required],
		}),
		estimatedEndDate: new FormControl<Date | null>(null, {
			nonNullable: false,
			validators: [Validators.required],
		}),
		estimatedBudget: new FormControl<number | null>(null, {
			nonNullable: false,
			validators: [Validators.required, Validators.min(0)],
		}),
		status: new FormControl<StageStatus | null>(null, {
			nonNullable: false,
			validators: [Validators.required],
		}),
	})

	readonly options = Object.entries(StageStatusRecord).map(([key, value]) => ({
		display: value,
		value: key as StageStatus,
	}))

	readonly isSucceful: Signal<boolean> = this.__storeService.isSuccessful
	readonly isLoading: Signal<boolean> = this.__storeService.isLoading

	onchangeSelect(value: StageStatus) {
		this.form.controls.status.setValue(value)
	}

	protected override FormValue(): Stages {
		return {
			name: this.form.controls.name.value,
			startDate: this.form.controls.startDate.value,
			estimatedEndDate: this.form.controls.estimatedEndDate.value,
			estimatedBudget: this.form.controls.estimatedBudget.value,
			status: this.form.controls.status.value,
		} as Stages
	}
}
