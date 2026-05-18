type Join<K, P> = K extends string ? (P extends string ? `${K}.${P}` : never) : never

type Prev = [never, 0, 1, 2, 3, 4] // Control de profundidad

export type NestedPropertyKeys<T, Depth extends number = 3> = [Depth] extends [never]
	? never
	: T extends object
		? {
				[K in keyof T & string]: T[K] extends object ? K | Join<K, NestedPropertyKeys<T[K], Prev[Depth]>> : K
			}[keyof T & string]
		: ''
