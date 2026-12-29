"""Small SQLite persistence layer for local AgriVed activity."""

from __future__ import annotations

import json
import sqlite3
from datetime import datetime, timezone
from pathlib import Path


def initialize_database(database_path: Path) -> None:
    database_path.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(database_path) as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS activity (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                kind TEXT NOT NULL CHECK (kind IN ('crop', 'leaf')),
                summary TEXT NOT NULL,
                details TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )


def save_activity(
    database_path: Path,
    kind: str,
    summary: str,
    details: dict,
) -> int:
    created_at = datetime.now(timezone.utc).isoformat(timespec="seconds")
    with sqlite3.connect(database_path) as connection:
        cursor = connection.execute(
            "INSERT INTO activity (kind, summary, details, created_at) VALUES (?, ?, ?, ?)",
            (kind, summary, json.dumps(details, ensure_ascii=False), created_at),
        )
        return int(cursor.lastrowid)


def get_recent_activity(database_path: Path, limit: int = 8) -> list[dict]:
    with sqlite3.connect(database_path) as connection:
        connection.row_factory = sqlite3.Row
        rows = connection.execute(
            "SELECT id, kind, summary, details, created_at FROM activity "
            "ORDER BY id DESC LIMIT ?",
            (limit,),
        ).fetchall()

    return [
        {
            "id": row["id"],
            "kind": row["kind"],
            "summary": row["summary"],
            "details": json.loads(row["details"]),
            "created_at": row["created_at"],
        }
        for row in rows
    ]
