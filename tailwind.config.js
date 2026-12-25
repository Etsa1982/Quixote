import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
	darkMode: 'class',
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				// Quixote palette: warm neutral browns that match our artwork (paper, ink, red sun)
				gray: {
					50: '#faf6f0',
					100: '#f0e8dc',
					200: '#e5dacb',
					300: '#d2c3ae',
					400: '#b5a48c',
					500: '#968570',
					600: '#6f604f',
					700: '#56493c',
					800: 'var(--color-gray-800, #5a4d3f)',
					850: 'var(--color-gray-850, #4b4034)',
					900: 'var(--color-gray-900, #3e352b)',
					950: 'var(--color-gray-950, #332b23)'
				},
				// accents: toasted brown / terracotta instead of blue
				blue: {
					50: '#fbf4ec',
					100: '#f5e4d0',
					200: '#ebc9a3',
					300: '#dcaa76',
					400: '#c98c52',
					500: '#ae7240',
					600: '#925b32',
					700: '#764828',
					800: '#5d3920',
					900: '#482c19',
					950: '#2f1c10'
				},
				// "black" becomes ink brown
				black: '#1a1410'
			},
			typography: {
				DEFAULT: {
					css: {
						pre: false,
						code: false,
						'pre code': false,
						'code::before': false,
						'code::after': false
					}
				}
			},
			padding: {
				'safe-bottom': 'env(safe-area-inset-bottom)'
			}
		}
	},
	plugins: [typography]
};
