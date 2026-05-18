import { Component } from '@angular/core'
import { ToastComponent } from '@components/toasts/toast/toast.component'

@Component({
	selector: 'app-danger-toast',
	imports: [ToastComponent],
	template: ` <app-toast severity="danger" /> `,
})
export class DangerToastComponent {}
