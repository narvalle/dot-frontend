import { computed, Injectable, Signal } from '@angular/core'
import { ApiError } from '@definitions/api/api-error.definition'
import { patchState, SignalState, signalState } from '@ngrx/signals'

type RequestStatus = 'idle' | 'loading' | 'successful' | { error: ApiError }

interface RequestStatusState {
	requestStatus: RequestStatus
}

@Injectable({
	providedIn: 'root',
})
export class RequestStatusFeatureService {
	private readonly initialRequestStatusState: RequestStatusState = {
		requestStatus: 'idle',
	}

	private readonly requestStatusState: SignalState<RequestStatusState> = signalState<RequestStatusState>(
		this.initialRequestStatusState
	)

	isLoading: Signal<boolean> = computed((): boolean => this.requestStatusState.requestStatus() === 'loading')

	isSuccessful: Signal<boolean> = computed((): boolean => this.requestStatusState.requestStatus() === 'successful')

	error: Signal<ApiError | null> = computed((): ApiError | null => {
		const requestStatus: RequestStatus = this.requestStatusState.requestStatus()

		if (typeof requestStatus === 'object') {
			return requestStatus.error
		}

		return null
	})

	protected initRequest(): void {
		patchState(this.requestStatusState, { requestStatus: 'loading' })
	}

	protected completeRequest(error?: ApiError): void {
		if (error) {
			this.setRequestStatusAsError(error)

			return
		}

		this.setRequestStatusAsSuccessful()
	}

	private setRequestStatusAsSuccessful(): void {
		patchState(this.requestStatusState, { requestStatus: 'successful' })
	}

	private setRequestStatusAsError(error: ApiError): void {
		patchState(this.requestStatusState, { requestStatus: { error } })
	}
}
