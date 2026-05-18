import { Component, input, InputSignal } from '@angular/core'
import { ToDatetimePipe } from '@pipes/to-datetime-pipe'

@Component({
	selector: 'app-cell-datetime',
	imports: [ToDatetimePipe],
	template: `<span class="text-primary-900 max-w-sm truncate font-mono">{{ value() | toDatetime: format() }}</span>`,
})
export class CellDateTime {
	readonly value: InputSignal<Date> = input.required<Date>()
	readonly format: InputSignal<string> = input('dd/MM/yyyy -  HH:mm')
}
