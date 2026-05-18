import { Injectable } from '@angular/core'
import { StorageItem } from '@definitions/storage/storage-item.definition'
import { StorageKey } from '@enums/storage-key.enum'

@Injectable({
	providedIn: 'root',
})
export class StorageService {
	setItem(item: StorageItem): void {
		if (item.value === null) return

		localStorage.setItem(item.key, item.value)
	}

	getItem(key: StorageKey): StorageItem {
		const item: StorageItem = {
			key,
			value: this.getItemFromStorage(key),
		}

		return item
	}

	clearItem(key: StorageKey): void {
		localStorage.removeItem(key)
	}

	clearStorage(): void {
		localStorage.clear()
	}

	private getItemFromStorage(key: StorageKey): string | null {
		return localStorage.getItem(key)
	}
}
