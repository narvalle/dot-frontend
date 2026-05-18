import { DataTableColumn } from './column.definition'

export interface DataTableRowContext<TEntity> {
	$implicit: TEntity
	columns: DataTableColumn[]
}
