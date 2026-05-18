import { Component } from '@angular/core'
import { ToastComponent } from '@components/toasts/toast/toast.component'

@Component({
	selector: 'app-warn-toast',
	imports: [ToastComponent],
	template: ` <app-toast severity="warn" /> `,
})
export class WarnToastComponent {}
