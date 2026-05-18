import { StorageKey } from '@enums/storage-key.enum'

export interface StorageItem {
	key: StorageKey
	value: string | null
}
