import { Component } from '@angular/core'
import { DangerToastComponent } from '@components/toasts/danger-toast/danger-toast.component'
import { InfoToastComponent } from '@components/toasts/info-toast/info-toast.component'
import { SuccessToastComponent } from '@components/toasts/success-toast/success-toast.component'
import { WarnToastComponent } from '@components/toasts/warn-toast/warn-toast.component'

@Component({
	selector: 'app-toasts-portal',
	imports: [SuccessToastComponent, InfoToastComponent, WarnToastComponent, DangerToastComponent],
	template: `
		<app-success-toast />
		<app-info-toast />
		<app-warn-toast />
		<app-danger-toast />
	`,
})
export class ToastsPortalComponent {}
