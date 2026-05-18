import { MenuItem } from 'primeng/api'

export const NAVBAR_ROUTES: MenuItem[] = [
	{
		label: 'Dashboard',
		icon: 'i-tabler-layout-dashboard-filled',
		routerLink: '/app/dashboard',
	},
	{
		label: 'Ventas',
		icon: 'i-tabler-coin-filled',
		routerLink: '/app/sales',
	},
	{
		label: 'Compras',
		icon: 'i-tabler-shopping-cart-filled',
		routerLink: '/app/shopping',
		// state: {
		// 	canToggle: false,
		// },
		// items: [
		// 	{
		// 		label: 'Ordenes de Compra',
		// 		icon: 'i-tabler-rotate-2',
		// 		routerLink: '/app/shopping/purchase-list',
		// 	},
		// 	{
		// 		label: 'Finalizadas',
		// 		icon: 'i-tabler-circle-dashed-check',
		// 		routerLink: '/app/shopping/completed-list',
		// 	},
		// 	{
		// 		label: 'CANCELADAS',
		// 		icon: 'i-tabler-cancel',
		// 		routerLink: '/app/shopping/canceled-list',
		// 	},
		// 	{
		// 		label: 'Mostrar todas',

		// 		routerLink: '/app/shopping/list',
		// 	},
		// ],
	},
	{
		label: 'Inventarios',
		routerLink: '/app/stocks',
		icon: 'i-tabler-package',
		// state: {
		// 	canToggle: false,
		// },
		// items: [
		// 	{
		// 		label: 'Productos',
		// 		routerLink: '/app/stocks/products',
		// 	},
		// 	{
		// 		label: 'Proveedores',
		// 		routerLink: '/app/stocks/suppliers',
		// 	},
		// 	{
		// 		label: 'Almacenes',
		// 		routerLink: '/app/inventories/warehouses',
		// 		icon: 'i-tabler-packages',
		// 	},
		// 	{
		// 		label: 'Lotes',
		// 		routerLink: '/app/inventories/lotes',
		// 		icon: 'i-tabler-truck-loading',
		// 	},
		// ],
	},
	{
		label: 'Reportes',
		routerLink: '/app/reports',
		icon: 'i-tabler-bar-chart-filled',
	},
	{
		label: 'Configuracion',
		routerLink: '/app/settings',
		icon: 'i-tabler-settings',
		state: {
			canToggle: false,
		},
		items: [
			{
				label: 'Usuarios',
				routerLink: '/app/settings/users',
				icon: 'i-tabler-users',
			},
			{
				label: 'Permisos',
				routerLink: '/app/settings/permissions',
				icon: 'i-tabler-shield',
			},
			{
				label: 'Administracion del sistema',
				routerLink: '/app/settings/system-administration',
			},
		],
	},
]
