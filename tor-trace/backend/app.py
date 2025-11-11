from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from contextlib import asynccontextmanager
from datetime import datetime, timezone
import asyncio
from database.mongo import init_mongo, close_mongo, get_db
from honeypot.simulator import HoneypotSimulator
from ml_model.model import ThreatModel

# Global instances
threat_model = ThreatModel()
honeypot_sim: HoneypotSimulator | None = None


@asynccontextmanager
async def lifespan(app: FastAPI):
	# Startup
	await init_mongo()
	global honeypot_sim
	db = get_db()
	honeypot_sim = HoneypotSimulator(db)
	asyncio.create_task(honeypot_sim.run())
	yield
	# Shutdown
	if honeypot_sim:
		await honeypot_sim.stop()
	await close_mongo()


app = FastAPI(lifespan=lifespan)

# CORS middleware
app.add_middleware(
	CORSMiddleware,
	allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
	allow_credentials=True,
	allow_methods=["*"],
	allow_headers=["*"],
)


class AnalyzePayload(BaseModel):
	ip: str
	packet_size: int
	latency: float
	request_rate: float


@app.get("/")
def home():
	return {"message": "TOR-TRACE backend is running!"}


@app.post("/analyze")
async def analyze(payload: AnalyzePayload):
	db = get_db()
	result = threat_model.predict_with_explainability(
		payload.ip, payload.packet_size, payload.latency, payload.request_rate
	)
	# Store analysis
	await db["analyses"].insert_one({
		"ip": payload.ip,
		"packet_size": payload.packet_size,
		"latency": payload.latency,
		"request_rate": payload.request_rate,
		"label": result.label,
		"confidence": result.confidence,
		"reasons": result.reasons,
		"created_at": datetime.now(timezone.utc),
	})
	return {
		"label": result.label,
		"confidence": result.confidence,
		"reasons": result.reasons,
	}


@app.get("/logs")
async def get_logs(limit: int = Query(50, ge=1, le=1000)):
	db = get_db()
	cursor = db["honeypot_logs"].find().sort("created_at", -1).limit(limit)
	logs = await cursor.to_list(length=limit)
	# Convert ObjectId to string for JSON serialization
	for log in logs:
		log["_id"] = str(log["_id"])
	return logs


@app.get("/ml-status")
async def ml_status():
	status = threat_model.status()
	return {
		"model_health": "healthy" if status["trained"] else "not_trained",
		"model_type": status["model"],
		"last_inference": status["last_inference"],
		"explainability": "rule-based confidence and reasons provided",
	}


@app.get("/honeypot-feed")
async def honeypot_feed(limit: int = Query(50, ge=1, le=1000)):
	db = get_db()
	cursor = db["honeypot_logs"].find().sort("created_at", -1).limit(limit)
	logs = await cursor.to_list(length=limit)
	for log in logs:
		log["_id"] = str(log["_id"])
	return logs
