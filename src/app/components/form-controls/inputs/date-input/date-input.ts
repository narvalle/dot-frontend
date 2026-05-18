import { Component, input, InputSignal } from '@angular/core'
import { FormControlWrapperComponent } from '../../../wrappers/forms/form-control-wrapper/form-control-wrapper.component'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { FormControlErrorMap } from '@definitions/forms/form-control-error-map.definition'
import { DatePicker } from 'primeng/datepicker'
import { CommonModule } from '@angular/common'

@Component({
	selector: 'app-date-input',
	imports: [FormControlWrapperComponent, DatePicker, ReactiveFormsModule, CommonModule],
	template: ` @let hasInteracted = control().dirty || control().touched;
		@let isInvalid = control().invalid && hasInteracted;
		@let isValid = control().valid && hasInteracted;

		<app-form-control-wrapper>
			<label
				[for]="id()"
				class="text-primary-800 text-sm"
				[ngClass]="{
					'text-primary-700': isValid,
					'opacity-65': isDisabled(),
					'text-danger': isInvalid,
					'font-medium': isValid || isInvalid,
				}"
				>{{ label() }}</label
			>
			<p-datepicker
				[formControl]="control()"
				[iconDisplay]="'input'"
				[showIcon]="true"
				[showOnFocus]="false"
				[placeholder]="placeholder()"
				[ngClass]="{
					'p-invalid': isInvalid,
					'p-valid': isValid,
					'p-default': !hasInteracted,
				}"
				inputId="icondisplay"
				dateFormat="dd-mm-yy"
				size="small"
				appendTo="body"
			/>
		</app-form-control-wrapper>`,
})
export class DateInput {
	readonly id: InputSignal<string> = input.required<string>()
	readonly label: InputSignal<string> = input.required<string>()
	readonly control: InputSignal<FormControl<Date | null>> = input.required<FormControl<Date | null>>()

	readonly minLenth: InputSignal<number> = input<number>(5)
	readonly maxLenth: InputSignal<number> = input<number>(50)
	readonly placeholder: InputSignal<string> = input<string>('día-mes-año')
	readonly shouldAutoFocus: InputSignal<boolean> = input<boolean>(false)
	readonly controlErrorMap: InputSignal<FormControlErrorMap> = input<FormControlErrorMap>({})
	readonly autocomplete: InputSignal<string> = input<string>('')
	readonly isDisabled: InputSignal<boolean> = input<boolean>(false)
}
