import { Location } from '@angular/common'
import { inject, Injectable } from '@angular/core'
import { Router } from '@angular/router'

@Injectable({
	providedIn: 'root',
})
export class NavigationService {
	private readonly __location = inject(Location)
	private readonly __router = inject(Router)

	get routerEvents() {
		return this.__router.events
	}

	get currentRoute(): string {
		return this.__router.url
	}

	get currentModuleRoute(): string {
		return this.currentRoute.split('/')[2]
	}

	get currentChildModuleRoute(): string {
		return this.currentRoute.split('/')[3]
	}

	onBack() {
		this.__location.back()
	}

	navigateTo(url: string) {
		this.__router.navigate([url])
	}

	dispose() {
		this.__router.dispose()
	}
}
