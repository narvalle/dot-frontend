import { Routes } from '@angular/router'

export const projectsRoutes: Routes = [
	{
		path: '',
		redirectTo: 'list',
		pathMatch: 'full',
	},
	{
		path: 'list',
		loadComponent: () =>
			import('@modules/projects/presentation/pages/list/list.component').then((m) => m.ProjectListComponent),
	},
	{
		path: 'detail/:id',
		loadComponent: () =>
			import('@modules/projects/presentation/pages/detail/detail.component').then((m) => m.ProjectDetailComponent),
	},
]
