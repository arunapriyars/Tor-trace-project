/** @type {import('tailwindcss').Config} */
export default {
	content: ['./index.html', './src/**/*.{ts,tsx}'],
	theme: {
		extend: {
			colors: {
				background: '#0b0f19',
				panel: '#101625',
				neon: {
					green: '#39FF14',
					blue: '#00E5FF',
					pink: '#FF00E5',
				},
			},
			boxShadow: {
				neon: '0 0 10px rgba(57,255,20,0.7), 0 0 20px rgba(57,255,20,0.5)',
				neonBlue: '0 0 10px rgba(0,229,255,0.7), 0 0 20px rgba(0,229,255,0.5)',
			},
			animation: {
				'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
				'matrix': 'matrix 30s linear infinite',
			},
			keyframes: {
				matrix: {
					'0%': { transform: 'translateY(-100%)' },
					'100%': { transform: 'translateY(100%)' },
				},
			},
		},
	},
	plugins: [],
}



