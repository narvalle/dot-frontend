import { ToastModule } from 'primeng/toast'

import { Component, input, InputSignal } from '@angular/core'
import { ToastTemplateComponent } from '@components/toasts/toast-template/toast-template.component'
import { SeverityBadge } from '@definitions/styles/severity.definition'

@Component({
	selector: 'app-toast',
	imports: [ToastModule, ToastTemplateComponent],
	template: `
		<p-toast [life]="3500" [key]="severity()" position="bottom-right">
			<ng-template let-message #headless let-closeFn="closeFn">
				<app-toast-template
					[severity]="severity()"
					[summary]="message.summary"
					[detail]="message.detail"
					(onClose)="closeFn($event)"
				/>
			</ng-template>
		</p-toast>
	`,
})
export class ToastComponent {
	readonly severity: InputSignal<SeverityBadge> = input.required<SeverityBadge>()
}
