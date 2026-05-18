import { Component } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { PageTitle } from '@components/form-controls/texts/page-title/page-title'

@Component({
	selector: 'app-main',
	imports: [RouterOutlet, PageTitle],
	template: `
		<div class="flex w-full transform flex-col justify-center gap-2 p-2 transition-all duration-300 ease-linear">
			<app-page-title title="DOT Proyectos" />

			<router-outlet />
		</div>
	`,
})
export class MainComponent {}
