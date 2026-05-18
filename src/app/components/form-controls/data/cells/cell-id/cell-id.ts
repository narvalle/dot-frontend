import { Component, input, InputSignal } from '@angular/core'

@Component({
	selector: 'app-cell-id',
	imports: [],
	template: `<td class="text-primary-700 group max-w-32 truncate font-mono hover:max-w-xs">
		<span class="group-hover:bg-primary-100 rounded-lg px-3 py-1">
			{{ value() }}
		</span>
	</td>`,
})
export class CellId {
	readonly value: InputSignal<string> = input.required<string>()
}
