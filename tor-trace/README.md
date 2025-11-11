TOR-TRACE: An Advanced Threat Tracking and De-Anonymization Framework for the Dark Web
======================================================================================

Futuristic, dark-themed full-stack cybersecurity dashboard featuring:
- FastAPI backend with ML anomaly detection (Isolation Forest)
- Real-time honeypot activity simulation and log feed
- MongoDB storage for logs and analyses
- React + Tailwind CSS + Recharts cyber-style UI

Tech Stack
----------
- Frontend: React (Vite) + TypeScript + Tailwind CSS + Recharts
- Backend: FastAPI (Uvicorn)
- Database: MongoDB (local or Atlas) via Motor
- ML: scikit-learn, numpy, pandas

Project Structure
-----------------
tor-trace/
- frontend/
- backend/
  - app.py
  - requirements.txt
  - .env.example
  - ml_model/
  - honeypot/
  - database/

Backend Setup
-------------
1) Create and activate a virtual environment:
- Windows (PowerShell)
  python -m venv .venv
  .venv\\Scripts\\Activate.ps1

2) Install dependencies:
  pip install -r backend/requirements.txt

3) Configure environment:
- Copy backend/.env.example to backend/.env and edit as needed.
- If you have a local MongoDB running at mongodb://localhost:27017, defaults will work.

4) Run the server:
  uvicorn backend.app:app --reload --host 0.0.0.0 --port 8000

Frontend Setup
--------------
1) Install dependencies:
  cd frontend
  npm install

2) Start the dev server:
  npm run dev

By default the frontend runs at http://localhost:5173 and backend at http://localhost:8000.

API Summary
-----------
- POST /analyze
  Body: { ip, packet_size, latency, request_rate }
  Returns: { label: \"Normal\"|\"Malicious\", confidence: number, reasons: string[] }

- GET /logs
  Query: limit (optional, default 50)
  Returns: latest honeypot logs

- GET /ml-status
  Returns: model health, last inference summary and explainability hints

- GET /honeypot-feed
  Returns: recent honeypot activity (suitable for polling)

Notes
-----
- This is an educational, beginner-friendly project with a futuristic look-and-feel, not production-hardened.
- The honeypot is simulated; no active network capture is performed.
- The explainable confidence engine provides simple rule-based reasons to accompany ML outputs.

Troubleshooting
---------------
- If MongoDB is not running, install it locally or use MongoDB Atlas and set MONGODB_URI in backend/.env.
- CORS: ensure frontend URL (http://localhost:5173) is allowed in the backend CORS settings in backend/app.py.




