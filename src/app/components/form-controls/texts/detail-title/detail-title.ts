import { Component, input, InputSignal } from '@angular/core'

@Component({
	selector: 'app-detail-title',
	imports: [],
	template: ` <p
		class="flex w-fit items-center gap-2 rounded-xl px-2 py-1 text-sm font-semibold shadow"
		[class.bg-primary-300]="isAccent()"
		[class.bg-primary-200]="!isAccent()"
		[class.text-primary-950]="isAccent()"
		[class.text-primary-900]="!isAccent()"
	>
		<i class="text-lg" [class]="iconTitle()"></i><span class="-mt-0.5">{{ title() }}</span>
	</p>`,
})
export class DetailTitle {
	readonly title: InputSignal<string> = input.required<string>()
	readonly iconTitle: InputSignal<string> = input<string>('i-tabler-user-circle')
	readonly isAccent: InputSignal<boolean> = input<boolean>(false)
}
