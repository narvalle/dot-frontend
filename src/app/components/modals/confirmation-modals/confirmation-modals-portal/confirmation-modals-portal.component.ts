import { Component } from '@angular/core'
import { DangerConfirmationModalComponent } from '@components/modals/confirmation-modals/danger-confirmation-modal/danger-confirmation-modal.component'
import { InfoConfirmationModalComponent } from '@components/modals/confirmation-modals/info-confirmation-modal/info-confirmation-modal.component'
import { SuccessConfirmationModalComponent } from '@components/modals/confirmation-modals/success-confirmation-modal/success-confirmation-modal.component'
import { WarnConfirmationModalComponent } from '@components/modals/confirmation-modals/warn-confirmation-modal/warn-confirmation-modal.component'

@Component({
	selector: 'app-confirmation-modals-portal',
	imports: [
		SuccessConfirmationModalComponent,
		InfoConfirmationModalComponent,
		WarnConfirmationModalComponent,
		DangerConfirmationModalComponent,
	],
	template: `
		<app-success-confirmation-modal />
		<app-info-confirmation-modal />
		<app-warn-confirmation-modal />
		<app-danger-confirmation-modal />
	`,
})
export class ConfirmationModalsPortalComponent {}
