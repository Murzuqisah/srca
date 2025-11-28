from dataclasses import dataclass
from datetime import datetime
from typing import Dict, List


@dataclass
class ConnectivityReport:
    location_id: str
    signal_strength: str
    network_type: str
    download_speed: float
    upload_speed: float
    latency: float
    provider: str
    timestamp: datetime
    quality_score: float = 0.0


class ConnectivityEngine:
    """Core connectivity analysis and mapping engine"""

    def __init__(self):
        self.quality_thresholds = {
            "excellent": {"download": 50, "upload": 20, "latency": 20},
            "good": {"download": 25, "upload": 10, "latency": 50},
            "fair": {"download": 10, "upload": 5, "latency": 100},
            "poor": {"download": 0, "upload": 0, "latency": float("inf")},
        }

    def calculate_quality_score(self, report: ConnectivityReport) -> float:
        """Calculate overall connectivity quality score (0-100)"""
        download_score = min(report.download_speed / 50 * 40, 40)
        upload_score = min(report.upload_speed / 20 * 30, 30)
        latency_score = max(30 - (report.latency / 100 * 30), 0)

        return round(download_score + upload_score + latency_score, 1)

    def classify_signal_strength(
        self, download: float, upload: float, latency: float
    ) -> str:
        """Classify signal strength based on performance metrics"""
        for level, thresholds in self.quality_thresholds.items():
            if (
                download >= thresholds["download"]
                and upload >= thresholds["upload"]
                and latency <= thresholds["latency"]
            ):
                return level
        return "poor"

    async def process_connectivity_report(self, data: Dict) -> ConnectivityReport:
        """Process incoming connectivity data"""
        report = ConnectivityReport(
            location_id=data["location_id"],
            signal_strength=data.get("signal_strength", "unknown"),
            network_type=data.get("network_type", "unknown"),
            download_speed=float(data.get("download_speed", 0)),
            upload_speed=float(data.get("upload_speed", 0)),
            latency=float(data.get("latency", 999)),
            provider=data.get("provider", "unknown"),
            timestamp=datetime.utcnow(),
        )

        # Calculate quality score
        report.quality_score = self.calculate_quality_score(report)

        # Auto-classify if not provided
        if report.signal_strength == "unknown":
            report.signal_strength = self.classify_signal_strength(
                report.download_speed, report.upload_speed, report.latency
            )

        return report

    async def generate_heatmap_data(
        self, reports: List[ConnectivityReport]
    ) -> List[Dict]:
        """Generate heatmap visualization data"""
        heatmap_points = []

        for report in reports:
            heatmap_points.append(
                {
                    "lat": 0.0,  # Will be populated from location data
                    "lng": 0.0,
                    "intensity": report.quality_score / 100,
                    "quality_score": report.quality_score,
                    "signal_strength": report.signal_strength,
                    "provider": report.provider,
                }
            )

        return heatmap_points

    async def detect_outages(
        self, recent_reports: List[ConnectivityReport]
    ) -> List[Dict]:
        """Detect potential network outages"""
        outages = []

        # Group by location and provider
        location_groups = {}
        for report in recent_reports:
            key = f"{report.location_id}_{report.provider}"
            if key not in location_groups:
                location_groups[key] = []
            location_groups[key].append(report)

        # Analyze each group for outage patterns
        for key, reports in location_groups.items():
            if len(reports) >= 3:  # Need minimum reports
                poor_reports = [r for r in reports if r.quality_score < 20]
                if len(poor_reports) / len(reports) > 0.7:  # 70% poor quality
                    outages.append(
                        {
                            "location_id": reports[0].location_id,
                            "provider": reports[0].provider,
                            "severity": (
                                "high"
                                if len(poor_reports) / len(reports) > 0.9
                                else "medium"
                            ),
                            "affected_reports": len(poor_reports),
                            "detected_at": datetime.utcnow(),
                        }
                    )

        return outages


connectivity_engine = ConnectivityEngine()
