import { Button } from 'primeng/button'
import { FluidModule } from 'primeng/fluid'

import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core'
import { IconPosition } from '@definitions/styles/icon-position.definition'
import { Severity } from '@definitions/styles/severity.definition'

@Component({
	selector: 'app-button',
	imports: [Button, FluidModule],
	template: `
		<p-button
			[type]="type()"
			[label]="label()"
			[severity]="severity()"
			[icon]="icon()"
			[iconPos]="iconPosition()"
			[loading]="isLoading()"
			[disabled]="isDisabled()"
			(click)="click()"
			class="truncate text-sm"
			fluid
			raised
			size="small"
		/>
	`,
})
export class ButtonComponent {
	readonly type: InputSignal<string> = input.required<string>()
	readonly label: InputSignal<string> = input.required<string>()
	readonly severity: InputSignal<Severity> = input.required<Severity>()

	readonly icon: InputSignal<string | undefined> = input<string | undefined>(undefined)
	readonly iconPosition: InputSignal<IconPosition> = input<IconPosition>('left')
	readonly isLoading: InputSignal<boolean> = input<boolean>(false)
	readonly isDisabled: InputSignal<boolean> = input<boolean>(false)

	readonly onClick: OutputEmitterRef<void> = output<void>()

	click(): void {
		this.onClick.emit()
	}
}
