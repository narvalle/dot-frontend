import { Component, inject, input, InputSignal, output, OutputEmitterRef } from '@angular/core'
import { FormGroup, NonNullableFormBuilder } from '@angular/forms'
import { BaseStoreService } from '@base/presentation/lib/stores/base.store.service'
import { EntityPage } from '@definitions/entities/entity-page.definition'
import { Entity } from '@definitions/entities/entity.definition'
import { SuccessFormData } from '@definitions/forms/form-data.definition'

@Component({
	selector: 'app-create-form-base',
	imports: [],
	template: '',
})
export abstract class CreateFormBase<TEntity extends Entity> {
	protected abstract readonly __storeService: BaseStoreService<TEntity, EntityPage<TEntity>>
	protected abstract readonly form: FormGroup

	private readonly _formbuilder: NonNullableFormBuilder = inject(NonNullableFormBuilder)

	readonly canShow: InputSignal<boolean> = input.required()

	readonly onclose: OutputEmitterRef<void> = output<void>()
	readonly onsuccess: OutputEmitterRef<SuccessFormData<TEntity>> = output<SuccessFormData<TEntity>>()

	protected abstract FormValue(): TEntity

	get formBuilder(): NonNullableFormBuilder {
		return this._formbuilder
	}

	get formValues(): TEntity {
		return this.form.value
	}

	onCloseDialog() {
		this.onclose.emit()
		this.form.reset()
	}

	onSubmit() {
		if (this.form.invalid) {
			this.form.markAllAsTouched()

			return
		}

		this.onsuccess.emit({
			data: this.FormValue(),
			canContinue: this.form.get('canContinue')?.value ?? false,
		})

		this.form.reset()
	}
}
