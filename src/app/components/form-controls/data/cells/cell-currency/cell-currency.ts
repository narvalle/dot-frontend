import { Component, input, InputSignal } from '@angular/core'
import { ToCurrencyPipe } from '@pipes/to-currency-pipe'

@Component({
	selector: 'app-cell-currency',
	imports: [ToCurrencyPipe],
	template: ` <span class="text-primary-950 w-fit font-mono font-semibold text-nowrap">{{
		value() | toCurrency
	}}</span>`,
})
export class CellCurrency {
	readonly value: InputSignal<number> = input.required<number>()
}
