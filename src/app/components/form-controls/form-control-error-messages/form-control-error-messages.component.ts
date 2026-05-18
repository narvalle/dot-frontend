import { KeyValuePipe } from '@angular/common'
import { Component, input, InputSignal } from '@angular/core'
import { FormControl } from '@angular/forms'
import { FORM_CONTROL_ERROR_MAP_DATA } from '@data/form-control-error.data'
import { FormControlErrorMap } from '@definitions/forms/form-control-error-map.definition'
import { TagModule } from 'primeng/tag'

@Component({
	selector: 'app-form-control-error-messages',
	imports: [KeyValuePipe, TagModule],
	template: `
		@let _control = control();
		@let _controlErrorMap = controlErrorMap();

		<div class="flex w-fit flex-col">
			@for (error of _control.errors | keyvalue; track error.key) {
				<p-tag
					icon="i-tabler-alert-triangle"
					severity="warn"
					class="rounded-lg text-xs"
					[value]="_controlErrorMap[error.key] || formControlErrorMap[error.key] || defaultError"
					@expandVerticalInAnimation
					@fadeInAnimation
					@collapseVerticalOutAnimation
					@fadeOutAnimation
				/>
			}
		</div>
	`,
})
export class FormControlErrorMessagesComponent {
	readonly control: InputSignal<FormControl> = input.required<FormControl>()
	readonly controlErrorMap: InputSignal<FormControlErrorMap> = input.required<FormControlErrorMap>()

	readonly defaultError: string = 'No key validation found'
	readonly formControlErrorMap: FormControlErrorMap = FORM_CONTROL_ERROR_MAP_DATA
}
