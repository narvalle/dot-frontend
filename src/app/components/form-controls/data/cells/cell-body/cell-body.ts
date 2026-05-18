import { Component, input, InputSignal } from '@angular/core'

@Component({
	selector: 'app-cell-body',
	imports: [],
	template: `<td class="text-primary-700 max-w-sm truncate">{{ value() }}</td>`,
})
export class CellBody {
	readonly value: InputSignal<string> = input.required<string>()
}
