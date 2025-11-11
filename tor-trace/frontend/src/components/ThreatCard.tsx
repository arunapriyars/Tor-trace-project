import React from 'react'

type Props = {
	ip: string
	attackType: string
	riskScore: number
}

export default function ThreatCard({ ip, attackType, riskScore }: Props) {
	const color =
		riskScore > 0.8 ? 'border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.5)]' :
		riskScore > 0.6 ? 'border-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.4)]' :
		'border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)]'

	return (
		<div className={`bg-panel/70 border ${color} rounded-lg p-4 backdrop-blur`}>
			<div className="text-sm text-cyan-300/80">Source IP</div>
			<div className="text-lg font-semibold">{ip}</div>
			<div className="mt-2 text-sm text-cyan-300/80">Attack</div>
			<div className="text-base">{attackType}</div>
			<div className="mt-3 text-sm text-cyan-300/80">Risk Score</div>
			<div className="text-2xl font-bold">{Math.round(riskScore * 100)}%</div>
		</div>
	)
}



