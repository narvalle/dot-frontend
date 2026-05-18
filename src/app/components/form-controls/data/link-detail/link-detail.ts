import { Component, input, InputSignal, ViewChild } from '@angular/core'

import { DetailFormItemButton } from '@components/form-controls/texts/detail-form-item-button/detail-form-item-button'
import { SeverityBadge } from '@definitions/styles/severity.definition'
import { CellLink } from '../cells/cell-link/cell-link'
import { Popover } from 'primeng/popover'

@Component({
	selector: 'app-popover-link-detail',
	imports: [DetailFormItemButton, CellLink, Popover],
	template: `
		@if (label()) {
			<app-detail-form-item-button
				[label]="label()"
				[content]="title()"
				[severity]="severity()"
				[isHorizontal]="isHorizontal()"
				[hasSeparator]="hasSeparator()"
				[icon]="iconTitle()"
				(onClick)="op.toggle($event)"
				(onEnter)="startPopoverDelay($event)"
				(onLeave)="cancelPopoverDelay()"
			/>
		} @else {
			<app-cell-link
				[value]="title()"
				[canHiddeIcon]="canHiddenIcon()"
				[severity]="severity()"
				[icon]="iconTitle()"
				(onClick)="op.toggle($event); $event.stopPropagation()"
				(onEnter)="startPopoverDelay($event)"
				(onLeave)="cancelPopoverDelay()"
			/>
		}
		<p-popover #op>
			<ng-content></ng-content>
		</p-popover>
	`,
})
export class PopoverLinkDetail {
	@ViewChild('op') popover!: Popover

	readonly title: InputSignal<string> = input.required<string>()
	readonly label: InputSignal<string> = input<string>('')
	readonly severity: InputSignal<SeverityBadge> = input<SeverityBadge>('secondary')

	readonly isHorizontal: InputSignal<boolean> = input<boolean>(false)
	readonly hasSeparator: InputSignal<boolean> = input<boolean>(false)
	readonly canHiddenIcon: InputSignal<boolean> = input<boolean>(false)
	readonly hasOpenHover: InputSignal<boolean> = input<boolean>(false)

	readonly iconTitle: InputSignal<string> = input<string>('i-tabler-external-link')

	private _onPopoverShowed = false
	private _hoverTimer!: ReturnType<typeof setTimeout>

	startPopoverDelay(event: Event) {
		if (this.hasOpenHover()) {
			if (this._onPopoverShowed) {
				return
			}

			this._hoverTimer = setTimeout(() => {
				this.popover.show(event)
				this._onPopoverShowed = true
			}, 1500)
		}
	}

	cancelPopoverDelay() {
		if (this.hasOpenHover()) {
			clearTimeout(this._hoverTimer)
			this.popover.hide()
			this._onPopoverShowed = false
		}
	}
}
