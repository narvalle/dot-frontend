import { Component, input, InputSignal } from '@angular/core'
import { DetailTitle } from '../detail-title/detail-title'
import { CommonModule } from '@angular/common'

@Component({
	selector: 'app-card-detail',
	imports: [DetailTitle, CommonModule],
	template: `
		<div
			class="flex w-full flex-col justify-between rounded-xl md:min-w-md"
			[ngClass]="{
				'bg-primary-50': !isAccent(),
				'bg-primary-100': isAccent(),
				'gap-3 p-4': !isSmall(),
				'gap-1 p-2': isSmall(),
				'h-fit': canFit(),
				'h-full': !canFit(),
			}"
		>
			<div
				class="flex flex-col"
				[ngClass]="{
					'gap-3': !isSmall(),
					'gap-1': isSmall(),
				}"
			>
				@if (title()) {
					<div class="mb-2 flex items-center justify-between gap-4">
						<app-detail-title [title]="title()" [iconTitle]="iconTitle()" />
						@if (subtitle()) {
							<span class="text-primary-800 rounded-lg px-1 py-0.5 text-sm font-medium shadow">{{ subtitle() }}</span>
						}
						<ng-content select="[subtitle]"></ng-content>
					</div>
				}
				<div class="flex w-full flex-col gap-3">
					<ng-content></ng-content>
				</div>
			</div>
			<ng-content select="[footer]"></ng-content>
		</div>
	`,
})
export class CardDetail {
	readonly title: InputSignal<string> = input<string>('')
	readonly iconTitle: InputSignal<string> = input<string>('i-tabler-info-circle')
	readonly subtitle: InputSignal<string> = input<string>('')
	readonly canShowBackButton: InputSignal<boolean> = input<boolean>(false)
	readonly isAccent: InputSignal<boolean> = input<boolean>(false)
	readonly isSmall: InputSignal<boolean> = input<boolean>(false)
	readonly canFit: InputSignal<boolean> = input<boolean>(false)
}
