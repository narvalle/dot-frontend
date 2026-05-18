import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core'
import { DetailTitle } from '@components/form-controls/texts/detail-title/detail-title'

@Component({
	selector: 'app-plain-detail',
	imports: [DetailTitle],
	template: ` @let canHiddenButton = buttonIcon() === '';
		<div
			class="flex w-full max-w-sm min-w-56 flex-col gap-3"
			[class.p-3]="informationTitle()"
			[class.p-0]="!informationTitle()"
		>
			@if (informationTitle()) {
				<app-detail-title [iconTitle]="informationTitleIcon()" [title]="informationTitle()" />
			}
			<div class="flex flex-col gap-1.5">
				<div
					class="bg-primary-50 border-primary-200 text-primary-900 flex justify-between gap-4 rounded-lg border px-2.5 py-1 text-base font-bold"
					[class.items-center]="!subtitle() && !codeLabel()"
					[class.pr-1]="!canHiddenButton"
				>
					<div class="flex flex-col">
						@if (codeLabel()) {
							<p class="bg-primary-300 w-fit rounded-lg px-2 py-1 text-xs font-bold">{{ codeLabel() }}</p>
						}

						<p class="flex flex-col">
							<span>{{ title() }}</span>
							@if (subtitle()) {
								<span class="text-sm/snug font-normal">{{ subtitle() }}</span>
							}
						</p>
					</div>
					@if (!canHiddenButton) {
						<button
							class="bg-primary-200 text-primary-700 hover:bg-primary-700 hover:text-primary-100 flex h-fit transform cursor-pointer items-center justify-center rounded-lg p-1.5 shadow duration-300 ease-linear"
							(click)="onsubmit.emit()"
						>
							<i class="text-lg" [class]="buttonIcon()"></i>
						</button>
					}
				</div>
			</div>
		</div>`,
})
export class PlainDetail {
	readonly title: InputSignal<string> = input.required<string>()
	readonly informationTitle: InputSignal<string> = input<string>('')
	readonly informationTitleIcon: InputSignal<string> = input('i-tabler-info-circle')

	readonly buttonIcon: InputSignal<string> = input<string>('i-tabler-edit')
	readonly subtitle: InputSignal<string> = input<string>('')
	readonly codeLabel: InputSignal<string> = input<string>('')

	readonly onsubmit: OutputEmitterRef<void> = output<void>()
}
