export const APP_ROUTES = {
	auth: {
		path: 'auth',
		login: {
			path: 'login',
			route: 'auth/login',
		},
	},
	main: {
		path: 'app',
		dashboard: {
			path: 'dashboard',
			route: 'app/dashboard',
		},
		stocks: {
			path: 'stocks',
			products: {
				path: 'products',
				route: 'app/stocks/products',
			},
		},
		shopping: {
			path: 'shopping',
		},
		sales: {
			path: 'sales',
		},
		settings: {
			path: 'settings',
		},
		users: {
			path: 'users',
		},
	},

	print: {
		path: 'print',
		invoice: {
			path: 'invoice/:id',
			route: 'print/invoice',
		},
	},
}
