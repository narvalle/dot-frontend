import { CommonModule } from '@angular/common'
import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core'
import {  SeverityBadge } from '@definitions/styles/severity.definition'
import { Tag } from 'primeng/tag'

@Component({
	selector: 'app-toast-template',
	imports: [Tag, CommonModule],
	template: `
		@let isSuccess = severity() === 'success';
		@let isInfo = severity() === 'info';
		@let isWarn = severity() === 'warn';
		@let isDanger = severity() === 'danger';

		<div
			class="flex flex-col rounded-2xl shadow-lg ring"
			[ngClass]="{
				'bg-primary-200 ring-primary-400 shadow-primary-700/20 text-primary-800': isSuccess,
				'bg-secondary-50 ring-secondary-200 text-secondary': isInfo,
				'bg-warn-50 ring-warn/25 text-warn-700': isWarn,
				'bg-danger-200 ring-danger-200 text-danger': isDanger,
			}"
		>
			<div class="flex items-center px-3 py-2">
				<!-- Icon -->
				<div
					class="bg-primary-300 rounded-xl p-0.5 px-1.5"
					[ngClass]="{
						'bg-primary-300': isSuccess,
						'bg-secondary-200': isInfo,
						'bg-warn-300/70': isWarn,
						'bg-danger-300': isDanger,
					}"
				>
					<i
						class="mt-1 size-10"
						[class]="{
							'i-tabler-checks': isSuccess,
							'i-tabler-info-circle': isInfo,
							'i-tabler-alert-triangle': isWarn,
							'i-tabler-alert-circle': isDanger,
						}"
					></i>
				</div>
				<!-- Content -->
				<div class="ml-3 w-0 flex-1">
					<p-tag [value]="summary()" [severity]="isInfo ? 'secondary' : severity()" [rounded]="true" />
					<p
						class="mt-1 text-sm font-medium"
						[class]="{
							'text-primary-700': isSuccess,
							'text-secondary': isInfo,
							'text-warn-600': isWarn,
							'text-danger-800': isDanger,
						}"
					>
						{{ detail() }}
					</p>
				</div>
				<!-- Close Button -->
				<div class="ml-4 flex shrink-0">
					<button
						type="button"
						class="cursor-pointer rounded-md bg-transparent hover:text-gray-600"
						(click)="close($event)"
					>
						<i class="i-tabler-x size-5"></i>
					</button>
				</div>
			</div>
		</div>
	`,
})
export class ToastTemplateComponent {
	readonly severity: InputSignal<SeverityBadge> = input.required<SeverityBadge>()
	readonly summary: InputSignal<string> = input.required<string>()
	readonly detail: InputSignal<string> = input.required<string>()

	readonly onclose: OutputEmitterRef<MouseEvent> = output<MouseEvent>()

	close(event: MouseEvent): void {
		this.onclose.emit(event)
	}
}
