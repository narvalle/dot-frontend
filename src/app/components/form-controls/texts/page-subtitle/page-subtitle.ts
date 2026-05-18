import { Component, inject, input, InputSignal } from '@angular/core'
import { NavigationService } from '@services/navigation/navigation.service'

@Component({
	selector: 'app-page-subtitle',
	imports: [],
	template: `
		<div class="flex items-center gap-1">
			@if (canShowBackButton()) {
				<button
					class="bg-primary-300 hover:bg-primary-500 border-primary-400 text-primary-700 mt-px flex cursor-pointer items-center justify-center rounded-md border px-0.5 shadow"
					(click)="goBack()"
				>
					<span>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							class="icon icon-tabler icons-tabler-outline icon-tabler-arrow-narrow-left"
						>
							<path stroke="none" d="M0 0h24v24H0z" fill="none" />
							<path d="M5 12l14 0" />
							<path d="M5 12l4 4" />
							<path d="M5 12l4 -4" />
						</svg>
					</span>
				</button>
			}
			<h2
				class="bg-primary-50 text-primary-800 border-primary-200 flex w-fit rounded-lg border px-3 py-px text-sm font-semibold shadow"
			>
				<span class="flex items-center gap-1">
					<span>{{ title() }}</span>
					<span><ng-content #title></ng-content></span>
				</span>
			</h2>
		</div>
	`,
})
export class PageSubtitle {
	private readonly _navigation = inject(NavigationService)

	readonly title: InputSignal<string> = input<string>('')
	readonly canShowBackButton: InputSignal<boolean> = input<boolean>(false)

	goBack() {
		this._navigation.onBack()
	}
}
