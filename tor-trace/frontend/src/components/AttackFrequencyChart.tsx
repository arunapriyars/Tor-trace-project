import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

type Props = {
	data: { time: string; count: number }[]
}

export default function AttackFrequencyChart({ data }: Props) {
	return (
		<div className="bg-panel/70 rounded-lg p-4 border border-cyan-900/30">
			<h3 className="mb-2 font-semibold">Attack Frequency</h3>
			<div className="h-64">
				<ResponsiveContainer width="100%" height="100%">
					<LineChart data={data}>
						<CartesianGrid strokeDasharray="3 3" stroke="#163243" />
						<XAxis dataKey="time" stroke="#74dff4" />
						<YAxis stroke="#74dff4" />
						<Tooltip contentStyle={{ background: '#101625', border: '1px solid #163243', color: '#d1d5db' }} />
						<Line type="monotone" dataKey="count" stroke="#00E5FF" strokeWidth={2} dot={false} />
					</LineChart>
				</ResponsiveContainer>
			</div>
		</div>
	)
}



