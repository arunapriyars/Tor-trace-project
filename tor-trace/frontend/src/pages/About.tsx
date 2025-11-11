import React from 'react'

export default function About() {
	return (
		<div className="prose prose-invert max-w-none">
			<h2 className="neon-text">About TOR-TRACE</h2>
			<p>
				TOR-TRACE is a beginner-friendly yet futuristic cyber threat tracking dashboard. It simulates honeypot activity,
				classifies traffic using an Isolation Forest anomaly detector, and stores telemetry in MongoDB. The UI is built with
				React, Tailwind, and Recharts for a sleek neon cyber look.
			</p>
			<ul>
				<li>Backend: FastAPI, Motor (MongoDB), scikit-learn</li>
				<li>Frontend: React + Tailwind + Recharts</li>
				<li>Endpoints: /analyze, /logs, /ml-status, /honeypot-feed</li>
				<li>Explainable Confidence Engine: rule-based reasons accompany ML outputs</li>
			</ul>
			<p>
				This project is for learning and demonstrations only. No real network interception is performed. The honeypot logs are simulated
				to provide realistic patterns in a safe environment.
			</p>
		</div>
	)
}



