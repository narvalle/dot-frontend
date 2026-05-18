import { Routes } from '@angular/router'

export const routes: Routes = [
	{ path: '', redirectTo: 'projects', pathMatch: 'full' },
	{
		path: 'projects',
		loadComponent: () => import('@modules/projects/presentation/projects.component').then((c) => c.MainComponent),
		loadChildren: () => import('@modules/projects/presentation/projects.routes').then((m) => m.projectsRoutes),
	},
]
