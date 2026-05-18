import { Pipe, PipeTransform } from '@angular/core'

@Pipe({
	name: 'toCurrency',
})
export class ToCurrencyPipe implements PipeTransform {
	transform(value: number | string): string {
		const emptyNumber = '$ 0.00'
		if (!value) return emptyNumber

		if (typeof value === 'number') {
			return `$ ${value.toFixed(2)}`
		}

		const fromValueString = Number(value)

		if (isNaN(fromValueString)) {
			return emptyNumber
		}

		return `$ ${fromValueString.toFixed(2)}`
	}
}
