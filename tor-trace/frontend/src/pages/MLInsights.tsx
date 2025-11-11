import React, { useEffect, useState } from 'react'
import NeonButton from '../components/NeonButton'
import { analyze, fetchMLStatus } from '../api'

export default function MLInsights() {
	const [status, setStatus] = useState<any>(null)
	const [form, setForm] = useState({ ip: '192.168.0.10', packet_size: 1200, latency: 50, request_rate: 30 })
	const [result, setResult] = useState<any>(null)
	const [loading, setLoading] = useState(false)

	useEffect(() => {
		let active = true
		const load = async () => {
			try {
				const s = await fetchMLStatus()
				if (active) setStatus(s)
			} catch {}
		}
		load()
		const id = setInterval(load, 6000)
		return () => { active = false; clearInterval(id) }
	}, [])

	const submit = async () => {
		setLoading(true)
		try {
			const r = await analyze(form)
			setResult(r)
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className="grid gap-6">
			<div className="bg-panel/60 border border-cyan-900/30 rounded-lg p-4">
				<h2 className="text-xl font-semibold mb-2">Model Status</h2>
				<pre className="text-sm whitespace-pre-wrap">{JSON.stringify(status, null, 2)}</pre>
			</div>

			<div className="bg-panel/60 border border-cyan-900/30 rounded-lg p-4">
				<h2 className="text-xl font-semibold mb-4">Analyze Traffic</h2>
				<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
					<label className="flex flex-col text-sm">
						<span className="text-cyan-300/80 mb-1">IP Address</span>
						<input className="bg-background border border-cyan-900/40 rounded p-2"
							value={form.ip}
							onChange={(e) => setForm({ ...form, ip: e.target.value })}/>
					</label>
					<label className="flex flex-col text-sm">
						<span className="text-cyan-300/80 mb-1">Packet Size</span>
						<input type="number" className="bg-background border border-cyan-900/40 rounded p-2"
							value={form.packet_size}
							onChange={(e) => setForm({ ...form, packet_size: Number(e.target.value) })}/>
					</label>
					<label className="flex flex-col text-sm">
						<span className="text-cyan-300/80 mb-1">Latency (ms)</span>
						<input type="number" className="bg-background border border-cyan-900/40 rounded p-2"
							value={form.latency}
							onChange={(e) => setForm({ ...form, latency: Number(e.target.value) })}/>
					</label>
					<label className="flex flex-col text-sm">
						<span className="text-cyan-300/80 mb-1">Request Rate (/s)</span>
						<input type="number" className="bg-background border border-cyan-900/40 rounded p-2"
							value={form.request_rate}
							onChange={(e) => setForm({ ...form, request_rate: Number(e.target.value) })}/>
					</label>
				</div>
				<div className="mt-4">
					<NeonButton onClick={submit} disabled={loading}>
						{loading ? 'Analyzing...' : 'Run Analysis'}
					</NeonButton>
				</div>
				{result && (
					<div className="mt-4">
						<h3 className="font-semibold mb-2">Result</h3>
						<pre className="text-sm whitespace-pre-wrap">{JSON.stringify(result, null, 2)}</pre>
					</div>
				)}
			</div>
		</div>
	)
}



