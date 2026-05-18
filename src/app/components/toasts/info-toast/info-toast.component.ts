import { Component } from '@angular/core'
import { ToastComponent } from '@components/toasts/toast/toast.component'

@Component({
	selector: 'app-info-toast',
	imports: [ToastComponent],
	template: ` <app-toast severity="info" /> `,
})
export class InfoToastComponent {}
