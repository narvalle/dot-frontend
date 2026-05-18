import { AutoFocusModule } from 'primeng/autofocus'
import { FluidModule } from 'primeng/fluid'
import { InputTextModule } from 'primeng/inputtext'
import { FloatLabelModule } from 'primeng/floatlabel'

import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { FormControlErrorMessagesComponent } from '@components/form-controls/form-control-error-messages/form-control-error-messages.component'
import { FormControlWrapperComponent } from '@components/wrappers/forms/form-control-wrapper/form-control-wrapper.component'
import { FormControlErrorMap } from '@definitions/forms/form-control-error-map.definition'

import { InputMaskModule } from 'primeng/inputmask'

@Component({
	selector: 'app-mask-input',
	imports: [
		ReactiveFormsModule,
		InputTextModule,
		AutoFocusModule,
		FluidModule,
		FormControlWrapperComponent,
		FormControlErrorMessagesComponent,
		FloatLabelModule,
		InputMaskModule,
	],
	template: `
		@let hasInteracted = control().dirty || control().touched;
		@let isInvalid = control().invalid && hasInteracted;
		@let isValid = control().valid;

		<app-form-control-wrapper>
			<label
				[for]="id()"
				[class.text-danger]="control().invalid"
				[class.font-medium]="isInvalid"
				class="text-sm"
				[class.opacity-65]="isDisabled()"
				>{{ label() }}</label
			>
			<p-inputMask
				type="text"
				class="rounded-lg border font-medium placeholder:font-normal focus:ring-2"
				[class.text-primary-700]="isValid"
				[class.font-semibold]="isValid"
				[class.text-danger]="isInvalid"
				[class]="{
					'border-primary': isValid,
					'ring-primary/25': isValid,
					'border-secondary-300': !hasInteracted,
					'ring-secondary/15': !hasInteracted,
					'bg-surface-50': !hasInteracted,
					'p-invalid': isInvalid,
				}"
				[id]="id()"
				[formControl]="control()"
				[mask]="mask()"
				[slotChar]="slotChar()"
				[placeholder]="placeholder()"
				[pAutoFocus]="shouldAutoFocus()"
				[autocomplete]="autocomplete()"
				(blur)="onblur.emit()"
				[minlength]="minLenth()"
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
export class MaskInputComponent {
	readonly id: InputSignal<string> = input.required<string>()
	readonly label: InputSignal<string> = input.required<string>()
	readonly control: InputSignal<FormControl> = input.required<FormControl>()
	readonly mask: InputSignal<string> = input.required<string>()

	readonly minLenth: InputSignal<number> = input<number>(5)
	readonly maxLenth: InputSignal<number> = input<number>(50)
	readonly placeholder: InputSignal<string> = input<string>('')
	readonly slotChar: InputSignal<string> = input<string>('')
	readonly shouldAutoFocus: InputSignal<boolean> = input<boolean>(false)
	readonly controlErrorMap: InputSignal<FormControlErrorMap> = input<FormControlErrorMap>({})
	readonly autocomplete: InputSignal<string> = input<string>('')
	readonly isDisabled: InputSignal<boolean> = input<boolean>(false)

	readonly onblur: OutputEmitterRef<void> = output<void>()
}
