import { MessageService } from 'primeng/api'

import { inject, Injectable } from '@angular/core'
import { Severity } from '@definitions/styles/severity.definition'

@Injectable({
	providedIn: 'root',
})
export class ToastService {
	private readonly messageService: MessageService = inject(MessageService)

	success(detail: string, summary: string = '¡Éxito!'): void {
		this.add('success', summary, detail)
	}

	danger(detail: string, summary: string = '¡Error!'): void {
		this.add('danger', summary, detail)
	}

	info(detail: string, summary: string = '¡Información!'): void {
		this.add('info', summary, detail)
	}

	warn(detail: string, summary: string = '¡Advertencia!'): void {
		this.add('warn', summary, detail)
	}

	error(detail: string, summary: string = '¡Advertencia!'): void {
		this.add('danger', summary, detail)
	}

	private add(key: Severity, summary: string, detail: string): void {
		this.messageService.add({ key, severity: 'custom', summary, detail })
	}
}
