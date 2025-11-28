"""Local stub used as fallback when `google.generativeai` package is missing.

This mirrors the external stub used at project root but is placed inside the `api`
package so it can be imported with a relative import in `api.services`.
"""

import json
from typing import Any


def configure(*, api_key: str | None = None) -> None:
    return None


class _Response:
    def __init__(self, text: str):
        self.text = text


class GenerativeModel:
    def __init__(self, name: str | None = None):
        self.name = name

    def generate_content(self, prompt: str | Any) -> _Response:
        result = {
            "quality_score": 50,
            "primary_issues": [],
            "recommendations": [],
            "best_provider": "Unknown",
            "optimal_times": ["00:00-01:00"],
            "infrastructure_needs": [],
            "cost_considerations": [],
            "emergency_alternatives": [],
        }
        return _Response(json.dumps(result))
