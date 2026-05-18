import { Component, input, InputSignal } from '@angular/core'

@Component({
	selector: 'app-cell-number',
	template: ` <span class="text-primary-800 w-fit font-mono font-semibold text-nowrap">{{ value() }}</span>`,
})
export class CellNumber {
	readonly value: InputSignal<number> = input.required<number>()
}
