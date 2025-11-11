from __future__ import annotations

from dataclasses import dataclass
from typing import List, Dict, Any, Tuple
import numpy as np
from sklearn.ensemble import IsolationForest
import ipaddress
from datetime import datetime, timezone


def ip_to_features(ip: str) -> List[float]:
	try:
		ip_obj = ipaddress.IPv4Address(ip)
		octets = [int(part) for part in ip.split(".")]
		# Normalize octets to [0, 1]
		return [o / 255.0 for o in octets]
	except Exception:
		return [0.0, 0.0, 0.0, 0.0]


def build_feature_vector(ip: str, packet_size: int, latency: float, request_rate: float) -> np.ndarray:
	ip_feats = ip_to_features(ip)
	# Normalize features approximately to [0, 1] ranges
	packet_norm = min(packet_size, 65535) / 65535.0
	latency_norm = min(latency, 2000.0) / 2000.0
	rate_norm = min(request_rate, 10000.0) / 10000.0
	return np.array(ip_feats + [packet_norm, latency_norm, rate_norm], dtype=np.float32)


@dataclass
class ExplainableConfidence:
	label: str
	confidence: float
	reasons: List[str]


class ThreatModel:
	def __init__(self) -> None:
		self.model = IsolationForest(
			n_estimators=200,
			max_samples='auto',
			contamination=0.05,
			random_state=42,
		)
		self._trained = False
		self._last: Dict[str, Any] = {}

	def _generate_synthetic_normal(self, n: int = 2000) -> np.ndarray:
		# Generate synthetic \"normal\" traffic
		ips = np.random.randint(1, 254, size=(n, 4)) / 255.0
		packet = np.clip(np.random.normal(loc=1500, scale=400, size=(n, 1)), 60, 4000) / 65535.0
		lat = np.clip(np.random.normal(loc=60, scale=30, size=(n, 1)), 1, 500) / 2000.0
		rate = np.clip(np.random.normal(loc=30, scale=20, size=(n, 1)), 1, 500) / 10000.0
		data = np.concatenate([ips, packet, lat, rate], axis=1).astype(np.float32)
		return data

	def train_if_needed(self) -> None:
		if self._trained:
			return
		X = self._generate_synthetic_normal()
		self.model.fit(X)
		self._trained = True

	def _explain(self, features: np.ndarray, label: str) -> Tuple[float, List[str]]:
		# Heuristic explanation based on feature deviations
		packet_norm = features[4]
		latency_norm = features[5]
		rate_norm = features[6]
		reasons: List[str] = []

		# Convert back to approximate raw values for readable messages
		packet_size = packet_norm * 65535.0
		latency_ms = latency_norm * 2000.0
		request_rate = rate_norm * 10000.0

		if label == "Malicious":
			if request_rate > 1500:
				reasons.append("abnormal packet rate")
			if packet_size > 8000:
				reasons.append("oversized packet size pattern")
			if latency_ms < 5:
				reasons.append("suspiciously low latency")
			if not reasons:
				reasons.append("multi-feature anomaly detected")
			confidence = 0.7 + min(0.3, (request_rate / 10000.0) + (packet_size / 65535.0))
		else:
			reasons.append("within expected network behavior")
			confidence = 0.7

		confidence = float(max(0.0, min(1.0, confidence)))
		return confidence, reasons

	def predict_with_explainability(self, ip: str, packet_size: int, latency: float, request_rate: float) -> ExplainableConfidence:
		self.train_if_needed()
		features = build_feature_vector(ip, packet_size, latency, request_rate)
		pred = self.model.predict(features.reshape(1, -1))[0]  # 1 for normal, -1 for anomaly
		label = "Normal" if pred == 1 else "Malicious"
		confidence, reasons = self._explain(features, label)
		self._last = {
			"time": datetime.now(timezone.utc).isoformat(),
			"ip": ip,
			"packet_size": packet_size,
			"latency": latency,
			"request_rate": request_rate,
			"label": label,
			"confidence": confidence,
			"reasons": reasons,
		}
		return ExplainableConfidence(label=label, confidence=confidence, reasons=reasons)

	def status(self) -> Dict[str, Any]:
		return {
			"trained": self._trained,
			"model": "IsolationForest",
			"last_inference": self._last or None,
		}




