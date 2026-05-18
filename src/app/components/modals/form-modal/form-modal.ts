import { Component, computed, input, InputSignal, output, OutputEmitterRef } from '@angular/core'
import { DialogModule } from 'primeng/dialog'
import { SecondaryButtonComponent } from '../../buttons/secondary-button/secondary-button.component'
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms'
import { ToggleSwitchModule } from 'primeng/toggleswitch'
import { PrimaryButtonComponent } from '@components/buttons/primary-button/primary-button.component'

@Component({
	selector: 'app-form-modal',
	imports: [
		DialogModule,
		SecondaryButtonComponent,
		FormsModule,
		PrimaryButtonComponent,
		ToggleSwitchModule,
		ReactiveFormsModule,
	],
	template: `<p-dialog [header]="header()" [visible]="canShow()" (visibleChange)="onVisibleChange($event)">
		@if (description()) {
			<p class="bg-primary-100 border-primary-200 text-primary-800 rounded-xl border p-2 font-medium shadow">
				{{ description() }}
			</p>
		}
		<form class="mt-4 flex flex-col gap-3" [formGroup]="form()" (ngSubmit)="onSubmit()">
			<ng-content></ng-content>
			@if (canShowContinue()) {
				<div class="flex w-full justify-end">
					<div class="flex items-start gap-2">
						<label for="canContinue" class="mt-0.5 text-sm font-medium" [class.text-primary-700]="canContinue()">
							{{ canContinueLabel() }}
						</label>
						<p-toggleSwitch id="canContinue" name="canContinue" formControlName="canContinue" />
					</div>
				</div>
			}
			<div class="flex flex-col items-end gap-3 md:flex-row md:justify-end" [class.pt-8]="!canHiddenButtons()">
				<div class="flex items-end justify-center md:w-full md:items-center md:justify-start">
					<ng-content select="[footer]"></ng-content>
				</div>

				@if (!canHiddenButtons()) {
					<div
						class="border-secondary-200 flex w-1/2 items-center justify-end gap-3 border-t-2 pt-3 md:border-none md:pt-0"
					>
						<app-secondary-button label="Cancelar" (onclick)="onCloseDialog()" />
						<app-primary-button label="Guardar cambios" [isLoading]="isLoading()" (onclick)="onSubmit()" />
					</div>
				}
			</div>
		</form>
	</p-dialog>`,
})
export class FormModal {
	readonly form: InputSignal<FormGroup> = input.required()
	readonly canShow: InputSignal<boolean> = input.required()
	readonly header: InputSignal<string> = input.required()

	readonly isLoading: InputSignal<boolean> = input(false)
	readonly canContinueLabel: InputSignal<string> = input('Continuar agregando')
	readonly canShowContinue: InputSignal<boolean> = input(false)
	readonly description: InputSignal<string> = input('')
	readonly canHiddenButtons: InputSignal<boolean> = input(false)

	readonly onclose: OutputEmitterRef<void> = output<void>()
	readonly onsuccess: OutputEmitterRef<void> = output<void>()

	canContinue = computed((): boolean => {
		return this.form().get('canContinue')?.value || false
	})

	onCloseDialog() {
		this.onclose.emit()
		this.form().reset()
	}

	onSubmit() {
		if (this.form().invalid) {
			console.log('invalid')
			console.log(this.form().value)

			this.form().markAllAsTouched()

			return
		}

		this.onsuccess.emit()
	}

	onVisibleChange(visible: boolean) {
		if (!visible) {
			this.onCloseDialog()
		}
	}
}
