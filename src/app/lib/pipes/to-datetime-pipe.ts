import { Pipe, PipeTransform } from '@angular/core'
import { format } from 'date-fns'

@Pipe({
	name: 'toDatetime',
})
export class ToDatetimePipe implements PipeTransform {
	transform(value: Date, formatStr = 'dd/MM/yyyy HH:mm'): string {
		if (!value) return ''
		const date = typeof value === 'string' ? new Date(value) : value

		return format(date, formatStr)
	}
}
