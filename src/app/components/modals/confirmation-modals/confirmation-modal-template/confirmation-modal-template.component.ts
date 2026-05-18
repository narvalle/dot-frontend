import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core'
import { DangerButtonComponent } from '@components/buttons/danger-button/danger-button.component'
import { InfoButtonComponent } from '@components/buttons/info-button/info-button.component'
import { PrimaryButtonComponent } from '@components/buttons/primary-button/primary-button.component'
import { SecondaryButtonComponent } from '@components/buttons/secondary-button/secondary-button.component'
import { Severity } from '@definitions/styles/severity.definition'

@Component({
	selector: 'app-confirmation-modal-template',
	imports: [
		SecondaryButtonComponent,
		PrimaryButtonComponent,
		InfoButtonComponent,
		DangerButtonComponent,
		DangerButtonComponent,
	],
	template: `
		@let isSuccess = severity() === 'success';
		@let isInfo = severity() === 'info';
		@let isWarn = severity() === 'warn';
		@let isDanger = severity() === 'danger';

		<div
			class="rounded-xl p-3 pt-5 text-left sm:my-2 sm:w-full sm:max-w-lg sm:p-4"
			[class]="{
				'bg-success-50': isSuccess,
				'border-2': isSuccess,
				'border-success-600/30': isSuccess,
				'bg-white': isWarn || isInfo,
				'bg-danger-100': isDanger,
			}"
		>
			<div
				class="flex flex-col gap-3 sm:items-start"
				[class]="{
					'text-success-700': isSuccess,
					'text-info-600': isInfo,
					'text-warn-700': isWarn,
					'text-danger-800': isDanger,
				}"
			>
				<!-- Icon -->
				<div
					class="mx-auto flex size-8 shrink-0 items-center justify-center rounded-full shadow-lg sm:mx-0 sm:size-8"
					[class]="{
						'bg-success-700': isSuccess,
						'bg-info-100': isInfo,
						'bg-orange-200': isWarn,
						'bg-danger-200': isDanger,
					}"
				>
					<i
						class="size-6"
						[class]="{
							'bg-success-50': isSuccess,
							'i-tabler-check': isSuccess,
							'i-tabler-info-circle': isInfo,
							'i-tabler-alert-triangle': isWarn,
							'i-tabler-alert-circle': isDanger,
						}"
					></i>
				</div>
				<!-- Content -->
				<div class="text-centersm:text-left">
					<h3 class="text-base font-semibold" id="modal-title">{{ header() }}</h3>

					<p
						class="mt-1 max-w-sm text-sm"
						[class]="{
							'text-success-800': isSuccess,
							'text-info-800': isInfo,
							'text-neutral-500': isWarn,
							'text-danger-950': isDanger,
							'font-semibold': isDanger,
						}"
					>
						{{ message() }}
					</p>
				</div>
			</div>
			<!-- Actions -->
			<div class="mt-8 sm:flex sm:flex-row-reverse">
				<div class="max-sm:mb-3 sm:ml-3 sm:w-auto">
					@defer (when isSuccess) {
						<app-primary-button [label]="acceptLabel()" (onClick)="accept()" />
					}

					@defer (when isInfo) {
						<app-info-button [label]="acceptLabel()" (onClick)="accept()" />
					}

					@defer (when isWarn) {
						<app-danger-button [label]="acceptLabel()" (onClick)="accept()" icon="i-tabler-alert-triangle" />
					}

					@defer (when isDanger) {
						<app-danger-button [label]="acceptLabel()" (onClick)="accept()" />
					}
				</div>

				<app-secondary-button [label]="rejectLabel()" (onClick)="reject()" />
			</div>
		</div>
	`,
})
export class ConfirmationModalTemplateComponent {
	readonly severity: InputSignal<Severity> = input.required<Severity>()
	readonly header: InputSignal<string> = input.required<string>()
	readonly message: InputSignal<string> = input.required<string>()
	readonly acceptLabel: InputSignal<Severity> = input.required<Severity>()
	readonly rejectLabel: InputSignal<Severity> = input.required<Severity>()

	readonly onaccept: OutputEmitterRef<void> = output<void>()
	readonly onreject: OutputEmitterRef<void> = output<void>()

	accept(): void {
		this.onaccept.emit()
	}

	reject(): void {
		this.onreject.emit()
	}
}
