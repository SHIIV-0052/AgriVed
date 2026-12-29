"""Explainable crop matching based on approximate growing-condition profiles."""

from __future__ import annotations

from math import sqrt

# Profiles are broad illustrative ranges, not a substitute for local extension advice.
CROP_PROFILES = [
    {
        "crop": "Rice",
        "icon": "🌾",
        "group": "Cereal",
        "ranges": {
            "nitrogen": (60, 100), "phosphorus": (35, 65), "potassium": (35, 55),
            "temperature": (22, 32), "humidity": (75, 95), "ph": (5.5, 7),
            "rainfall": (150, 300),
        },
    },
    {
        "crop": "Maize",
        "icon": "🌽",
        "group": "Cereal",
        "ranges": {
            "nitrogen": (60, 110), "phosphorus": (35, 65), "potassium": (15, 35),
            "temperature": (18, 30), "humidity": (50, 80), "ph": (5.5, 7.5),
            "rainfall": (60, 120),
        },
    },
    {
        "crop": "Wheat",
        "icon": "🌱",
        "group": "Cereal",
        "ranges": {
            "nitrogen": (50, 90), "phosphorus": (30, 60), "potassium": (25, 50),
            "temperature": (10, 25), "humidity": (40, 70), "ph": (6, 7.5),
            "rainfall": (40, 100),
        },
    },
    {
        "crop": "Chickpea",
        "icon": "🫘",
        "group": "Pulse",
        "ranges": {
            "nitrogen": (20, 50), "phosphorus": (45, 75), "potassium": (20, 45),
            "temperature": (15, 30), "humidity": (30, 60), "ph": (6, 8),
            "rainfall": (35, 80),
        },
    },
    {
        "crop": "Cotton",
        "icon": "☁️",
        "group": "Fiber",
        "ranges": {
            "nitrogen": (60, 110), "phosphorus": (35, 65), "potassium": (35, 65),
            "temperature": (21, 35), "humidity": (40, 70), "ph": (5.8, 8),
            "rainfall": (50, 120),
        },
    },
    {
        "crop": "Groundnut",
        "icon": "🥜",
        "group": "Oilseed",
        "ranges": {
            "nitrogen": (10, 40), "phosphorus": (25, 55), "potassium": (25, 55),
            "temperature": (20, 32), "humidity": (45, 75), "ph": (5.5, 7),
            "rainfall": (50, 100),
        },
    },
    {
        "crop": "Mung bean",
        "icon": "🫛",
        "group": "Pulse",
        "ranges": {
            "nitrogen": (10, 40), "phosphorus": (25, 55), "potassium": (15, 40),
            "temperature": (25, 35), "humidity": (40, 70), "ph": (6, 7.5),
            "rainfall": (35, 75),
        },
    },
    {
        "crop": "Banana",
        "icon": "🍌",
        "group": "Fruit",
        "ranges": {
            "nitrogen": (80, 130), "phosphorus": (60, 100), "potassium": (80, 140),
            "temperature": (24, 35), "humidity": (70, 95), "ph": (5.5, 7),
            "rainfall": (100, 250),
        },
    },
]

SCALES = {
    "nitrogen": 140,
    "phosphorus": 145,
    "potassium": 205,
    "temperature": 50,
    "humidity": 100,
    "ph": 14,
    "rainfall": 500,
}


def _distance(value: float, low: float, high: float, scale: float) -> float:
    if low <= value <= high:
        return 0.0
    gap = low - value if value < low else value - high
    return gap / scale


def recommend_crops(inputs: dict[str, float]) -> list[dict]:
    scored = []
    for profile in CROP_PROFILES:
        distances = {
            key: _distance(inputs[key], *bounds, SCALES[key])
            for key, bounds in profile["ranges"].items()
        }
        mean_squared_distance = sum(distance**2 for distance in distances.values()) / len(distances)
        score = max(0, round(100 * (1 - sqrt(mean_squared_distance))))
        matches = sum(distance == 0 for distance in distances.values())
        scored.append({**profile, "score": score, "matches": matches})

    scored.sort(key=lambda item: (item["score"], item["matches"]), reverse=True)
    return [{key: value for key, value in item.items() if key != "ranges"} for item in scored[:3]]
