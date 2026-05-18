import { Component } from '@angular/core'
import { ToastComponent } from '@components/toasts/toast/toast.component'

@Component({
	selector: 'app-success-toast',
	imports: [ToastComponent],
	template: ` <app-toast severity="success" /> `,
})
export class SuccessToastComponent {}
