import { Component, inject, input, InputSignal } from '@angular/core'
import { NavigationService } from '@services/navigation/navigation.service'

@Component({
	selector: 'app-page-title',
	imports: [],
	template: `
		<div class="flex items-center gap-1">
			@if (canShowBackButton()) {
				<button
					class="bg-primary-300 hover:bg-primary-500 border-primary-400 text-primary-700 flex cursor-pointer items-center justify-center rounded-md border p-1 px-1.5 shadow"
					(click)="goBack()"
				>
					<i class="i-tabler-arrow-left"></i>
				</button>
			}
			<h1
				class="text-primary-100 bg-primary-800 border-primary-400 flex w-fit items-center gap-2 rounded-xl rounded-l-md border-l-6 px-4 py-0.5 font-medium shadow-md"
			>
				@if (iconTitle()) {
					<i [class]="iconTitle()"></i>
				}
				<span class="flex">{{ title() }}</span>
			</h1>
		</div>
	`,
})
export class PageTitle {
	private readonly _navigation = inject(NavigationService)

	readonly title: InputSignal<string> = input.required<string>()
	readonly iconTitle: InputSignal<string> = input<string>('')
	readonly canShowBackButton: InputSignal<boolean> = input<boolean>(false)

	goBack() {
		this._navigation.onBack()
	}
}
