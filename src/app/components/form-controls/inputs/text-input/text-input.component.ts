import { AutoFocusModule } from 'primeng/autofocus'
import { FluidModule } from 'primeng/fluid'
import { InputTextModule } from 'primeng/inputtext'
import { FloatLabelModule } from 'primeng/floatlabel'

import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { FormControlErrorMessagesComponent } from '@components/form-controls/form-control-error-messages/form-control-error-messages.component'
import { FormControlWrapperComponent } from '@components/wrappers/forms/form-control-wrapper/form-control-wrapper.component'
import { FormControlErrorMap } from '@definitions/forms/form-control-error-map.definition'
import { CommonModule } from '@angular/common'

@Component({
	selector: 'app-text-input',
	imports: [
		ReactiveFormsModule,
		InputTextModule,
		AutoFocusModule,
		FluidModule,
		FormControlWrapperComponent,
		FormControlErrorMessagesComponent,
		FloatLabelModule,
		CommonModule,
	],
	template: `
		@let hasInteracted = control().dirty || control().touched;
		@let isInvalid = control().invalid && hasInteracted;
		@let isValid = control().valid;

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
			<input
				type="text"
				[id]="id()"
				class="transform rounded-lg border font-medium duration-400 ease-linear placeholder:font-normal focus:scale-[1.01] focus:shadow-lg focus:ring-2"
				[ngClass]="{
					'p-invalid': isInvalid,
					'p-valid': isValid,
					'p-default': !hasInteracted,
				}"
				[formControl]="control()"
				[placeholder]="placeholder()"
				[pAutoFocus]="shouldAutoFocus()"
				[autocomplete]="autocomplete()"
				[minlength]="minLenth()"
				[maxlength]="maxLenth()"
				(blur)="onblur.emit()"
				(ngModelChange)="onchange.emit($event)"
				fluid
				pInputText
				pSize="small"
			/>

			@defer {
				@if (isInvalid) {
					<app-form-control-error-messages [control]="control()" [controlErrorMap]="controlErrorMap()" />
				}
			}
		</app-form-control-wrapper>
	`,
})
export class TextInputComponent {
	readonly id: InputSignal<string> = input.required<string>()
	readonly label: InputSignal<string> = input.required<string>()
	readonly control: InputSignal<FormControl> = input.required<FormControl>()

	readonly minLenth: InputSignal<number> = input<number>(5)
	readonly maxLenth: InputSignal<number> = input<number>(50)
	readonly placeholder: InputSignal<string> = input<string>('')
	readonly shouldAutoFocus: InputSignal<boolean> = input<boolean>(false)
	readonly controlErrorMap: InputSignal<FormControlErrorMap> = input<FormControlErrorMap>({})
	readonly autocomplete: InputSignal<string> = input<string>('')
	readonly isDisabled: InputSignal<boolean> = input<boolean>(false)

	readonly onblur: OutputEmitterRef<void> = output<void>()
	readonly onchange: OutputEmitterRef<string> = output<string>()
}
