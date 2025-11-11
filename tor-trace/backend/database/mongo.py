import os
from typing import Optional
from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
from dotenv import load_dotenv

load_dotenv()

_client: Optional[AsyncIOMotorClient] = None
_db: Optional[AsyncIOMotorDatabase] = None


async def init_mongo() -> None:
	global _client, _db
	if _client is not None:
		return
	uri = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
	db_name = os.getenv("MONGODB_DB", "tor_trace")
	_client = AsyncIOMotorClient(uri)
	_db = _client[db_name]
	# Ensure indexes
	await _db["honeypot_logs"].create_index("created_at")
	await _db["analyses"].create_index("created_at")
	await _db["analyses"].create_index("ip")


async def close_mongo() -> None:
	global _client
	if _client is not None:
		_client.close()
		_client = None


def get_db() -> AsyncIOMotorDatabase:
	if _db is None:
		raise RuntimeError("Mongo not initialized")
	return _db




