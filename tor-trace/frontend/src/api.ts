const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export type AnalyzePayload = {
	ip: string
	packet_size: number
	latency: number
	request_rate: number
}

export async function fetchLogs(limit = 50) {
	const res = await fetch(`${BASE_URL}/logs?limit=${limit}`)
	if (!res.ok) throw new Error('Failed to fetch logs')
	return res.json()
}

export async function fetchMLStatus() {
	const res = await fetch(`${BASE_URL}/ml-status`)
	if (!res.ok) throw new Error('Failed to fetch ML status')
	return res.json()
}

export async function analyze(payload: AnalyzePayload) {
	const res = await fetch(`${BASE_URL}/analyze`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload),
	})
	if (!res.ok) throw new Error('Failed to analyze payload')
	return res.json()
}

export async function fetchHoneypotFeed(limit = 50) {
	const res = await fetch(`${BASE_URL}/honeypot-feed?limit=${limit}`)
	if (!res.ok) throw new Error('Failed to fetch honeypot feed')
	return res.json()
}



