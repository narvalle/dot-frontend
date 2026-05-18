/* eslint-disable @typescript-eslint/no-explicit-any */

import { Criteria } from '@definitions/filters/criteria.definition'

/* eslint-disable @typescript-eslint/no-unused-vars */
type Entry = [string, any]

export const convertObjectToQueryParamsString = (criteria: Criteria): string => {
	const entries: Entry[] = Object.entries(criteria)

	if (entries.length === 0) {
		return ''
	}

	const filteredEntries: Entry[] = entries.filter(([_, value]): boolean => value !== undefined)

	const queries: string[] = filteredEntries.map(([key, value]) => {
		return `${key}=${value}`
	})

	const queryString: string = queries.join('&')

	return queryString
}
