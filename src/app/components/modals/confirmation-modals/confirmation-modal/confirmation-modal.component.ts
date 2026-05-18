import { ConfirmDialogModule } from 'primeng/confirmdialog'

import { Component, input, InputSignal } from '@angular/core'
import { ConfirmationModalTemplateComponent } from '@components/modals/confirmation-modals/confirmation-modal-template/confirmation-modal-template.component'
import { Severity } from '@definitions/styles/severity.definition'

@Component({
	selector: 'app-confirmation-modal',
	imports: [ConfirmDialogModule, ConfirmationModalTemplateComponent],
	template: `
		<p-confirmdialog
			[key]="severity()"
			#cd
			[style]="{ background: 'transparent', border: 'none', 'box-shadow': 'none' }"
		>
			<ng-template #headless let-message let-onAccept="onAccept" let-onReject="onReject">
				<app-confirmation-modal-template
					[severity]="severity()"
					[header]="message.header"
					[message]="message.message"
					[acceptLabel]="message.acceptLabel"
					[rejectLabel]="message.rejectLabel"
					(onAccept)="onAccept()"
					(onReject)="onReject()"
				/>
			</ng-template>
		</p-confirmdialog>
	`,
})
export class ConfirmationModalComponent {
	readonly severity: InputSignal<Severity> = input.required<Severity>()
}
