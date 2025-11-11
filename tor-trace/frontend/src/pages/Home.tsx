import React from 'react'
import AttackFrequencyChart from '../components/AttackFrequencyChart'
import ThreatCard from '../components/ThreatCard'
import { useEffect, useMemo, useState } from 'react'
import { fetchHoneypotFeed } from '../api'

export default function Home() {
	const [feed, setFeed] = useState<any[]>([])

	useEffect(() => {
		let active = true
		const load = async () => {
			try {
				const data = await fetchHoneypotFeed(12)
				if (active) setFeed(data)
			} catch {}
		}
		load()
		const id = setInterval(load, 3000)
		return () => { active = false; clearInterval(id) }
	}, [])

	const chartData = useMemo(() => {
		const now = new Date()
		return Array.from({ length: 12 }).map((_, i) => {
			const t = new Date(now.getTime() - (11 - i) * 60 * 1000)
			return { time: t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), count: Math.floor(Math.random() * 10) + 1 }
		})
	}, [])

	return (
		<div className="grid gap-6">
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				{feed.slice(0, 6).map((item, idx) => (
					<ThreatCard key={idx} ip={item.ip} attackType={item.attack_type} riskScore={item.risk_score} />
				))}
			</div>
			<AttackFrequencyChart data={chartData} />
		</div>
	)
}



