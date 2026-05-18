import { CommonModule } from '@angular/common'
import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core'
import { RouterLink } from '@angular/router'
import { CellLink } from '@components/form-controls/data/cells/cell-link/cell-link'
import { SeverityBadge } from '@definitions/styles/severity.definition'

@Component({
	selector: 'app-detail-form-item-button',
	imports: [RouterLink, CellLink, CommonModule],
	template: ` <div
		class="flex justify-between text-sm"
		[ngClass]="{
			'flex-col gap-0.5': !isHorizontal(),
			'flex-row items-center': isHorizontal(),
			'gap-6 md:gap-10': isHorizontal() && !hasSeparator(),
			'gap-3': hasSeparator(),
			'text-primary-950': !isBold(),
			'text-primary-800 font-semibold': isBold(),
		}"
	>
		<p class="max-w-3xs truncate text-ellipsis">{{ label() }}</p>
		@if (hasSeparator()) {
			<div
				class="relative h-px min-w-12 grow border-t border-dashed decoration-2"
				[ngClass]="{
					'border-orange-400 text-orange-400': severity() === 'warn',
					'border-danger text-danger': severity() === 'danger',
					'border-primary-400 text-primary-400': severity() === 'success',
				}"
			>
				<i class="i-tabler-circle-filled absolute top-[-4.3px] -left-1 text-[8px]"></i>
				<i class="i-tabler-circle-filled absolute top-[-4.3px] -right-1 text-[8px]"></i>
			</div>
		}
		<app-cell-link
			[routerLink]="routerLink()"
			[value]="content()"
			[canHiddeIcon]="canHiddenIcon()"
			[severity]="severity()"
			[icon]="icon()"
			[isActive]="isActive()"
			[isMono]="isMonospace()"
			(onClick)="onclick.emit($event)"
			(onEnter)="onenter.emit($event)"
			(onLeave)="onleave.emit($event)"
		/>
	</div>`,
})
export class DetailFormItemButton {
	readonly content: InputSignal<string> = input.required<string>()
	readonly label: InputSignal<string> = input.required<string>()
	readonly routerLink: InputSignal<string> = input<string>('')
	readonly icon: InputSignal<string> = input<string>('')
	readonly canHiddenIcon: InputSignal<boolean> = input<boolean>(false)
	readonly isHorizontal: InputSignal<boolean> = input<boolean>(false)
	readonly isActive: InputSignal<boolean> = input<boolean>(false)
	readonly isBold: InputSignal<boolean> = input<boolean>(false)
	readonly severity: InputSignal<SeverityBadge> = input<SeverityBadge>('secondary')
	readonly hasSeparator: InputSignal<boolean> = input<boolean>(false)
	readonly isMonospace: InputSignal<boolean> = input<boolean>(false)

	readonly onclick: OutputEmitterRef<Event> = output()
	readonly onenter: OutputEmitterRef<Event> = output()
	readonly onleave: OutputEmitterRef<Event> = output()
}
