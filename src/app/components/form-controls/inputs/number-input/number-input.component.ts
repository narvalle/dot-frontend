import { AutoFocusModule } from 'primeng/autofocus'
import { FluidModule } from 'primeng/fluid'
import { InputTextModule } from 'primeng/inputtext'
import { FloatLabelModule } from 'primeng/floatlabel'

import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { FormControlErrorMessagesComponent } from '@components/form-controls/form-control-error-messages/form-control-error-messages.component'
import { FormControlWrapperComponent } from '@components/wrappers/forms/form-control-wrapper/form-control-wrapper.component'
import { FormControlErrorMap } from '@definitions/forms/form-control-error-map.definition'

import { InputNumber } from 'primeng/inputnumber'
import { InputNumberMode } from '@definitions/forms/input-number.definition'
import { CommonModule } from '@angular/common'

@Component({
	selector: 'app-number-input',
	imports: [
		ReactiveFormsModule,
		InputTextModule,
		AutoFocusModule,
		FluidModule,
		FormControlWrapperComponent,
		FormControlErrorMessagesComponent,
		FloatLabelModule,
		InputNumber,
		CommonModule,
	],
	template: `
		@let hasInteracted = control().dirty || control().touched;
		@let isInvalid = control().invalid && hasInteracted;
		@let isValid = control().valid;
		@let modeValue = mode();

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
			<p-inputNumber
				type="text"
				[id]="id()"
				[ngClass]="{
					'p-invalid': isInvalid,
					'p-valid': isValid,
					'p-default': !hasInteracted,
				}"
				[formControl]="control()"
				[placeholder]="placeholder()"
				[pAutoFocus]="shouldAutoFocus()"
				[autocomplete]="autocomplete()"
				(blur)="onblur.emit()"
				[minlength]="minLenth()"
				[minFractionDigits]="modeValue ? 2 : 0"
				[maxFractionDigits]="modeValue ? 2 : 0"
				[mode]="modeValue"
				[max]="maxLenth()"
				[min]="minLenth()"
				[prefix]="prefix()"
				locale="en-US"
				currency="USD"
				size="small"
			/>

			@defer {
				@if (isInvalid) {
					<app-form-control-error-messages [control]="control()" [controlErrorMap]="controlErrorMap()" />
				}
			}
		</app-form-control-wrapper>
	`,
})
export class NumberInputComponent {
	readonly id: InputSignal<string> = input.required<string>()
	readonly label: InputSignal<string> = input.required<string>()
	readonly control: InputSignal<FormControl> = input.required<FormControl>()

	readonly mode: InputSignal<InputNumberMode | undefined> = input<InputNumberMode | undefined>(undefined)
	readonly prefix: InputSignal<string> = input<string>('')

	readonly minLenth: InputSignal<number> = input<number>(0)
	readonly maxLenth: InputSignal<number | undefined> = input<number | undefined>(undefined)
	readonly placeholder: InputSignal<string> = input<string>('')
	readonly slotChar: InputSignal<string> = input<string>('')
	readonly shouldAutoFocus: InputSignal<boolean> = input<boolean>(false)
	readonly controlErrorMap: InputSignal<FormControlErrorMap> = input<FormControlErrorMap>({})
	readonly autocomplete: InputSignal<string> = input<string>('')
	readonly isDisabled: InputSignal<boolean> = input<boolean>(false)

	readonly onblur: OutputEmitterRef<void> = output<void>()
}
