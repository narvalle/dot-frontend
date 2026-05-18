import { CommonModule } from '@angular/common'
import { Component, input, InputSignal } from '@angular/core'

import { TooltipModule } from 'primeng/tooltip'

@Component({
	selector: 'app-detail-form-item',
	imports: [CommonModule, TooltipModule],
	template: `
		@if (content()) {
			<div
				class="text-primary-800 flex w-full justify-between text-sm"
				[ngClass]="{
					'flex-col gap-0.5': !isHorizontal(),
					'flex-row items-center': isHorizontal(),
					'gap-6 md:gap-10': isHorizontal() && !hasSeparator(),
					'gap-3': hasSeparator(),
				}"
			>
				<p class="shrink-0">{{ label() }}</p>

				@if (hasSeparator()) {
					<div class="border-primary-500 relative h-px min-w-12 grow border-t border-dashed decoration-2">
						<i class="i-tabler-circle-filled text-primary-600 absolute top-[-4.3px] -left-1 text-[8px]"></i>
						<i class="i-tabler-circle-filled text-primary-600 absolute top-[-4.3px] -right-1 text-[8px]"></i>
					</div>
				}

				<p
					class="text-primary-950 flex w-fit items-center"
					[pTooltip]="hasToast() ? tooltipContent : undefined"
					tooltipPosition="bottom"
				>
					<span
						class="w-fit truncate text-left text-base font-medium"
						[ngClass]="{
							'sm:text-sm': isSmall(),
							'text-lg font-semibold': isBig(),
							'font-mono': isMonospace(),
						}"
						>{{ content() }}</span
					>
				</p>
				<ng-template #tooltipContent>
					<p class="truncate">
						{{ content() }}
					</p>
				</ng-template>
			</div>
		}
	`,
})
export class DetailFormItem {
	readonly content: InputSignal<string> = input.required<string>()
	readonly label: InputSignal<string> = input.required<string>()
	readonly isHorizontal: InputSignal<boolean> = input<boolean>(false)
	readonly hasSeparator: InputSignal<boolean> = input<boolean>(false)
	readonly hasToast: InputSignal<boolean> = input<boolean>(false)
	readonly isSmall: InputSignal<boolean> = input<boolean>(false)
	readonly isBig: InputSignal<boolean> = input<boolean>(false)
	readonly isMonospace: InputSignal<boolean> = input<boolean>(false)
}
