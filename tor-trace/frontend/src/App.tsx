import { Link, Outlet, useLocation } from 'react-router-dom'

function NavLink({ to, label }: { to: string; label: string }) {
	const location = useLocation()
	const active = location.pathname === to || (to === '/' && location.pathname === '/')
	return (
		<Link
			to={to}
			className={`px-4 py-2 rounded-md transition-all ${
				active
					? 'bg-neon-blue/20 text-white shadow-neonBlue'
					: 'bg-panel/60 hover:bg-panel/80'
			}`}
			style={{ boxShadow: active ? '0 0 10px rgba(0,229,255,0.7)' : undefined }}
		>
			{label}
		</Link>
	)
}

export default function App() {
	return (
		<div className="min-h-screen bg-background">
			<header className="border-b border-cyan-900/30 bg-panel/60 backdrop-blur sticky top-0 z-10">
				<div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
					<h1 className="text-2xl font-bold neon-text">TOR-TRACE</h1>
					<nav className="flex gap-2">
						<NavLink to="/" label="Dashboard" />
						<NavLink to="/logs" label="Honeypot Logs" />
						<NavLink to="/ml" label="ML Insights" />
						<NavLink to="/about" label="About" />
					</nav>
				</div>
			</header>
			<main className="max-w-6xl mx-auto px-4 py-8">
				<Outlet />
			</main>
		</div>
	)
}

