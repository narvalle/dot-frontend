import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core'

@Component({
	selector: 'app-dropdown-item-button',
	imports: [],
	template: `
		<button
			class="hover:bg-primary-500 bg-primary-700 border-primary-600 text-primary-50 flex w-full cursor-pointer items-center gap-2.5 rounded-md border px-3 py-1.5 text-left text-sm/6 font-medium whitespace-nowrap first:rounded-t-xl last:rounded-b-xl"
			role="menuitem"
			tabindex="-1"
			[id]="value()"
			(click)="click()"
		>
			@if (icon()) {
				<i [class]="icon()" class="text-lg"></i>
			}
			<span class="-mt-0.5">{{ value() }}</span>
		</button>
	`,
})
export class DropdownItemButton {
	readonly value: InputSignal<string> = input.required<string>()
	readonly icon: InputSignal<string | undefined> = input<string>()

	readonly onclick: OutputEmitterRef<void> = output<void>()

	click(): void {
		this.onclick.emit()
	}
}
