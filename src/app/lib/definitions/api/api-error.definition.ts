export type ApiError = {
	status: number
	statusText: string
	url: string
	ok: boolean
	name: string
	message: string
	error: Error
}

type Error = {
	message: string
	code: number
	error: unknown
}
