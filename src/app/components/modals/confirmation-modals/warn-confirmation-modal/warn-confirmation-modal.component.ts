import { Component } from '@angular/core'
import { ConfirmationModalComponent } from '@components/modals/confirmation-modals/confirmation-modal/confirmation-modal.component'

@Component({
	selector: 'app-warn-confirmation-modal',
	imports: [ConfirmationModalComponent],
	template: ` <app-confirmation-modal severity="warn" /> `,
})
export class WarnConfirmationModalComponent {}
