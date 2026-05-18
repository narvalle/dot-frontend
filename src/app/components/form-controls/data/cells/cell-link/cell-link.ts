import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core'
import { RouterLink } from '@angular/router'
import { SeverityBadge } from '@definitions/styles/severity.definition'
import { Tag } from 'primeng/tag'

@Component({
	selector: 'app-cell-link',
	imports: [Tag, RouterLink],
	template: `
		@let hiddeIcon = canHiddeIcon();

		@if (routerLink()) {
			<p-tag
				[value]="value()"
				[severity]="severity()"
				[icon]="hiddeIcon ? '' : icon()"
				class="text-primary-950 w-fit cursor-pointer rounded-lg font-semibold"
				[routerLink]="routerLink()"
				(click)="onclick.emit($event); $event.stopPropagation()"
				(mouseenter)="onenter.emit($event)"
				(mouseleave)="onleave.emit($event)"
			/>
		} @else {
			<p-tag
				[value]="value()"
				[severity]="isActive() ? 'warn' : severity()"
				[icon]="hiddeIcon ? '' : icon()"
				class="text-primary-950 w-fit cursor-pointer rounded-lg font-semibold"
				[class]="{
					'font-mono': isMono(),
				}"
				(click)="onclick.emit($event); $event.stopPropagation()"
				(mouseenter)="onenter.emit($event)"
				(mouseleave)="onleave.emit($event)"
			/>
		}
	`,
})
export class CellLink {
	readonly value: InputSignal<string> = input.required<string>()
	readonly routerLink: InputSignal<string> = input<string>('')
	readonly icon: InputSignal<string> = input('i-tabler-external-link')
	readonly severity: InputSignal<SeverityBadge> = input<SeverityBadge>('info')
	readonly canHiddeIcon: InputSignal<boolean> = input<boolean>(false)
	readonly isActive: InputSignal<boolean> = input<boolean>(false)
	readonly isMono: InputSignal<boolean> = input<boolean>(false)

	readonly onclick: OutputEmitterRef<Event> = output<Event>()
	readonly onenter: OutputEmitterRef<Event> = output()
	readonly onleave: OutputEmitterRef<Event> = output()
}
