import { Component, inject, input, InputSignal, output, OutputEmitterRef, Signal } from '@angular/core'
import { FormGroup, NonNullableFormBuilder } from '@angular/forms'
import { BaseStoreService } from '@base/presentation/lib/stores/base.store.service'
import { EntityPage } from '@definitions/entities/entity-page.definition'
import { Entity } from '@definitions/entities/entity.definition'

@Component({
	selector: 'app-update-form-base',
	imports: [],
	template: '',
})
export abstract class UpdateFormBase<TEntity extends Entity, TPage extends EntityPage<TEntity>> {
	protected abstract readonly __storeService: BaseStoreService<TEntity, TPage>
	protected abstract readonly form: Signal<FormGroup>

	private readonly _formbuilder: NonNullableFormBuilder = inject(NonNullableFormBuilder)

	readonly record: InputSignal<TEntity> = input.required()
	readonly canShow: InputSignal<boolean> = input.required()
	readonly isEditable: InputSignal<boolean> = input(true)

	readonly onclose: OutputEmitterRef<void> = output<void>()

	protected readonly success: OutputEmitterRef<TEntity> = output<TEntity>()
	protected readonly delete: OutputEmitterRef<void> = output<void>()

	protected abstract FormValue(): TEntity

	get formBuilder(): NonNullableFormBuilder {
		return this._formbuilder
	}

	onCloseDialog() {
		this.onclose.emit()
		this.form().reset()
	}

	onSubmit() {
		if (this.form().invalid) {
			this.form().markAllAsTouched()

			return
		}

		this.success.emit(this.FormValue())

		this.form().reset()
	}

	onDelete(response: boolean) {
		if (response) {
			this.delete.emit()
			this.form().reset()
		}
	}
}
