import { Component } from '@angular/core'
import { ConfirmationModalComponent } from '@components/modals/confirmation-modals/confirmation-modal/confirmation-modal.component'

@Component({
	selector: 'app-success-confirmation-modal',
	imports: [ConfirmationModalComponent],
	template: ` <app-confirmation-modal severity="success" /> `,
})
export class SuccessConfirmationModalComponent {}
