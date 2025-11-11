import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import './index.css'
import Home from './pages/Home'
import HoneypotLogs from './pages/HoneypotLogs'
import MLInsights from './pages/MLInsights'
import About from './pages/About'

const router = createBrowserRouter([
	{
		path: '/',
		element: <App />,
		children: [
			{ index: true, element: <Home /> },
			{ path: 'logs', element: <HoneypotLogs /> },
			{ path: 'ml', element: <MLInsights /> },
			{ path: 'about', element: <About /> },
		],
	},
])

ReactDOM.createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<RouterProvider router={router} />
	</React.StrictMode>
)



