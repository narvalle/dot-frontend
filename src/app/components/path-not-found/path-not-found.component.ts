import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import { PrimaryButtonComponent } from '@components/buttons/primary-button/primary-button.component'

@Component({
	selector: 'app-path-not-found',
	imports: [RouterLink, PrimaryButtonComponent],
	template: `
		<div class="flex min-h-screen flex-col items-center justify-center gap-10">
			<div class="flex flex-col gap-4 text-center">
				<h1 class="text-primary motion-preset-slide-down text-4xl font-bold sm:text-6xl">404</h1>
				<h2 class="motion-preset-slide-up text-2xl font-semibold sm:text-5xl">Página no encontrada</h2>
				<p class="motion-preset-expand motion-delay-300 text-lg text-gray-700 sm:text-xl">
					Lo siento, no pudimos encontrar la página que buscabas.
				</p>
			</div>
			<app-primary-button
				class="motion-preset-shake motion-delay-500"
				label="Ir al inicio"
				icon="i-tabler-home"
				routerLink="/"
			/>
		</div>
	`,
})
export class PathNotFoundComponent {}
