import { Pipe, PipeTransform } from '@angular/core'
import { ProjectStatusRecord } from '@data/project-status.data'
import { ProjectStatus } from '@enums/project-status.enum'

@Pipe({
	name: 'toProjectStatus',
})
export class ToProjectStatusPipe implements PipeTransform {
	transform(value: ProjectStatus): string {
		return (ProjectStatusRecord[value] || value).toUpperCase()
	}
}
