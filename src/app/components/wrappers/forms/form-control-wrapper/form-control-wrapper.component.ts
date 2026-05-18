import { Component } from '@angular/core'

@Component({
	selector: 'app-form-control-wrapper',
	imports: [],
	template: `
		<div class="flex w-full flex-col gap-2">
			<ng-content />
		</div>
	`,
})
export class FormControlWrapperComponent {}
