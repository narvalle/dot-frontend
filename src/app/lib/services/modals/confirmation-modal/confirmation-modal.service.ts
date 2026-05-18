import { ConfirmationService } from 'primeng/api'

import { inject, Injectable } from '@angular/core'
import { Severity } from '@definitions/styles/severity.definition'

@Injectable({
	providedIn: 'root',
})
export class ConfirmationModalService {
	private readonly confirmationService: ConfirmationService = inject(ConfirmationService)

	async success(header: string, message: string, acceptLabel?: string, rejectLabel?: string): Promise<boolean> {
		return this.confirm('success', header, message, acceptLabel, rejectLabel)
	}

	async danger(header: string, message: string, acceptLabel?: string, rejectLabel?: string): Promise<boolean> {
		return this.confirm('danger', header, message, acceptLabel, rejectLabel)
	}

	async info(header: string, message: string, acceptLabel?: string, rejectLabel?: string): Promise<boolean> {
		return this.confirm('info', header, message, acceptLabel, rejectLabel)
	}

	async warn(header: string, message: string, acceptLabel?: string, rejectLabel?: string): Promise<boolean> {
		return this.confirm('warn', header, message, acceptLabel, rejectLabel)
	}

	private confirm(
		key: Severity,
		header: string,
		message: string,
		acceptLabel: string = 'Aceptar',
		rejectLabel: string = 'Cancelar'
	): Promise<boolean> {
		return new Promise<boolean>((resolve, reject): void => {
			try {
				this.confirmationService.confirm({
					key,
					header,
					message,
					acceptLabel,
					rejectLabel,
					accept: (): void => {
						resolve(true)
					},
					reject: (): void => {
						resolve(false)
					},
				})
			} catch (error) {
				reject(error)
			}
		})
	}
}
