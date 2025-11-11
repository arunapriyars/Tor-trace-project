import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: 'green' | 'blue' | 'pink'
}

export default function NeonButton({ variant = 'green', className = '', ...props }: Props) {
	const colorClass =
		variant === 'green' ? 'text-neon-green shadow-neon' :
		variant === 'blue' ? 'text-neon-blue shadow-neonBlue' :
		'text-neon-pink'
	return (
		<button
			{...props}
			className={`px-4 py-2 rounded-md bg-panel/60 border border-cyan-800/30 hover:bg-panel transition ${colorClass} ${className}`}
		/>
	)
}



