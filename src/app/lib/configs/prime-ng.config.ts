import { PrimeNGConfigType } from 'primeng/config'

import Aura from '@primeuix/themes/aura'

export const PRIME_NG_CONFIG: PrimeNGConfigType = {
	ripple: true,

	theme: {
		preset: Aura,
		options: {
			darkModeSelector: 'dark',
			cssLayer: {
				name: 'primeng',
				order: 'theme, base, primeng',
			},
		},
	},
}
