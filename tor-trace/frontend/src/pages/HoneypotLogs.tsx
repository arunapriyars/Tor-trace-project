import React, { useEffect, useState } from 'react'
import { fetchLogs } from '../api'

export default function HoneypotLogs() {
	const [logs, setLogs] = useState<any[]>([])
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		let active = true
		const load = async () => {
			try {
				const data = await fetchLogs(100)
				if (active) {
					setLogs(data)
					setLoading(false)
				}
			} catch {
				if (active) setLoading(false)
			}
		}
		load()
		const id = setInterval(load, 4000)
		return () => { active = false; clearInterval(id) }
	}, [])

	return (
		<div className="bg-panel/60 rounded-lg border border-cyan-900/30 p-4">
			<h2 className="text-xl font-semibold mb-4">Real-Time Honeypot Logs</h2>
			{loading ? <div>Loading...</div> : (
				<div className="overflow-x-auto">
					<table className="w-full text-sm">
						<thead className="text-cyan-300/80">
							<tr className="text-left">
								<th className="py-2">Time</th>
								<th>IP</th>
								<th>Attack</th>
								<th>Risk</th>
								<th>Packet</th>
								<th>Latency</th>
								<th>Rate</th>
							</tr>
						</thead>
						<tbody>
							{logs.map((log) => (
								<tr key={log._id} className="border-t border-cyan-900/20">
									<td className="py-2">{new Date(log.created_at).toLocaleTimeString()}</td>
									<td>{log.ip}</td>
									<td>{log.attack_type}</td>
									<td>{Math.round(log.risk_score * 100)}%</td>
									<td>{log.packet_size}</td>
									<td>{log.latency_ms} ms</td>
									<td>{log.request_rate}/s</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}
		</div>
	)
}



