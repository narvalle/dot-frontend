import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core'
import { ButtonComponent } from '@components/buttons/button/button.component'
import { IconPosition } from '@definitions/styles/icon-position.definition'

@Component({
	selector: 'app-secondary-button',
	imports: [ButtonComponent],
	template: `
		<app-button
			type="button"
			severity="secondary"
			[label]="label()"
			[icon]="icon()"
			[iconPosition]="iconPosition()"
			[isLoading]="isLoading()"
			[isDisabled]="isDisabled()"
			(onClick)="click()"
		/>
	`,
})
export class SecondaryButtonComponent {
	readonly label: InputSignal<string> = input.required<string>()

	readonly icon: InputSignal<string | undefined> = input<string | undefined>(undefined)
	readonly iconPosition: InputSignal<IconPosition> = input<IconPosition>('left')
	readonly isLoading: InputSignal<boolean> = input<boolean>(false)
	readonly isDisabled: InputSignal<boolean> = input<boolean>(false)

	readonly onclick: OutputEmitterRef<void> = output<void>()

	click(): void {
		this.onclick.emit()
	}
}
