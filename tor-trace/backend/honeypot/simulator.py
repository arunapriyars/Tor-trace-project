import asyncio
import random
from datetime import datetime, timezone
from typing import Optional, Dict, Any
from motor.motor_asyncio import AsyncIOMotorDatabase


ATTACK_TYPES = [
	"SSH Brute Force",
	"SQL Injection",
	"RDP Exploit",
	"HTTP Flood",
	"DNS Amplification",
	"Port Scan",
	"Credential Stuffing",
]

COMMON_USERNAMES = ["root", "admin", "test", "guest", "user"]
COMMON_PASSWORDS = ["123456", "password", "admin", "root", "toor"]


def random_ip() -> str:
	return ".".join(str(random.randint(1, 254)) for _ in range(4))


class HoneypotSimulator:
	def __init__(self, db: AsyncIOMotorDatabase) -> None:
		self.db = db
		self._running = False
		self._task: Optional[asyncio.Task] = None

	async def run(self) -> None:
		self._running = True
		while self._running:
			await self._emit_fake_log()
			# Randomized interval for more realistic feed
			await asyncio.sleep(random.uniform(0.8, 2.4))

	async def stop(self) -> None:
		self._running = False

	async def _emit_fake_log(self) -> None:
		ip = random_ip()
		attack = random.choice(ATTACK_TYPES)
		log: Dict[str, Any] = {
			"ip": ip,
			"attack_type": attack,
			"risk_score": round(random.uniform(0.2, 0.98), 2),
			"packet_size": random.randint(60, 12000),
			"latency_ms": round(random.uniform(2, 500), 2),
			"request_rate": round(random.uniform(5, 4000), 2),
			"username": random.choice(COMMON_USERNAMES),
			"password": random.choice(COMMON_PASSWORDS),
			"created_at": datetime.now(timezone.utc),
			"message": f"Simulated {attack} from {ip}",
		}
		await self.db["honeypot_logs"].insert_one(log)




