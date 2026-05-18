import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core'
import { provideRouter } from '@angular/router'

import { routes } from './app.routes'
import { provideHttpClient } from '@angular/common/http'
import { ConfirmationService as PrimeNGConfirmationService, MessageService as PrimeNGMessageService } from 'primeng/api'
import { providePrimeNG } from 'primeng/config'
import { PRIME_NG_CONFIG } from './lib/configs/prime-ng.config'
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async'

export const appConfig: ApplicationConfig = {
	providers: [
		provideZonelessChangeDetection(),
		provideBrowserGlobalErrorListeners(),
		provideRouter(routes),
		provideHttpClient(),
		provideAnimationsAsync(),
		providePrimeNG(PRIME_NG_CONFIG),
		PrimeNGConfirmationService,
		PrimeNGMessageService,
	],
}
