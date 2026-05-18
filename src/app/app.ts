import { Component } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { ConfirmationModalsPortalComponent } from '@components/modals/confirmation-modals/confirmation-modals-portal/confirmation-modals-portal.component'
import { ToastsPortalComponent } from '@components/toasts/toasts-portal/toasts-portal.component'

@Component({
	selector: 'app-root',
	imports: [RouterOutlet, ConfirmationModalsPortalComponent, ToastsPortalComponent],
	template: ` <router-outlet />

		<p class="fixed right-1/2 bottom-1 text-center text-xs font-semibold">Version 0.0.1</p>

		@defer {
			<app-confirmation-modals-portal />
			<app-toasts-portal />
		}`,
})
export class App {}
