import math
from typing import Any, Dict, List


class MapService:

    @staticmethod
    def generate_cell_towers() -> List[Dict[str, Any]]:
        """Generate cell tower data for African locations"""
        towers = [
            {
                "id": "tower_001",
                "name": "Nairobi Central Tower",
                "latitude": -1.2921,
                "longitude": 36.8219,
                "provider": "Safaricom",
                "technology": ["2G", "3G", "4G", "5G"],
                "coverage_radius": 5000,
                "signal_strength": -65,
                "bandwidth": 100,
                "status": "active",
            },
            {
                "id": "tower_002",
                "name": "Kibera Tower",
                "latitude": -1.3133,
                "longitude": 36.7892,
                "provider": "Airtel",
                "technology": ["3G", "4G"],
                "coverage_radius": 3000,
                "signal_strength": -75,
                "bandwidth": 50,
                "status": "active",
            },
            {
                "id": "tower_003",
                "name": "Lagos Island Tower",
                "latitude": 6.4541,
                "longitude": 3.3947,
                "provider": "MTN",
                "technology": ["2G", "3G", "4G"],
                "coverage_radius": 4000,
                "signal_strength": -70,
                "bandwidth": 75,
                "status": "active",
            },
            {
                "id": "tower_004",
                "name": "Cape Town CBD Tower",
                "latitude": -33.9249,
                "longitude": 18.4241,
                "provider": "Vodacom",
                "technology": ["3G", "4G", "5G"],
                "coverage_radius": 6000,
                "signal_strength": -60,
                "bandwidth": 120,
                "status": "active",
            },
        ]
        return towers

    @staticmethod
    def calculate_coverage_zones(towers: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Calculate coverage zones with signal strength gradients"""
        coverage_zones = []

        for tower in towers:
            # Generate coverage rings with decreasing signal strength
            for ring in range(3):
                radius = tower["coverage_radius"] * (1 - ring * 0.3)
                signal_loss = ring * 15

                coverage_zones.append(
                    {
                        "tower_id": tower["id"],
                        "center_lat": tower["latitude"],
                        "center_lng": tower["longitude"],
                        "radius": radius,
                        "signal_strength": tower["signal_strength"] - signal_loss,
                        "coverage_quality": ["excellent", "good", "fair"][ring],
                        "color": ["#00ff00", "#ffff00", "#ff8800"][ring],
                        "provider": tower["provider"],
                    }
                )

        return coverage_zones

    @staticmethod
    def get_user_coverage(
        lat: float, lng: float, towers: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """Get network coverage for user location"""
        best_coverage = {
            "signal_strength": -120,
            "provider": "No Coverage",
            "technology": [],
            "bandwidth": 0,
            "distance_to_tower": float("inf"),
        }

        for tower in towers:
            distance = MapService.calculate_distance(
                lat, lng, tower["latitude"], tower["longitude"]
            )

            if distance <= tower["coverage_radius"]:
                # Calculate signal strength based on distance
                signal_loss = (distance / tower["coverage_radius"]) * 30
                effective_signal = tower["signal_strength"] - signal_loss

                if effective_signal > best_coverage["signal_strength"]:
                    best_coverage = {
                        "signal_strength": effective_signal,
                        "provider": tower["provider"],
                        "technology": tower["technology"],
                        "bandwidth": tower["bandwidth"]
                        * (1 - distance / tower["coverage_radius"]),
                        "distance_to_tower": distance,
                        "tower_id": tower["id"],
                    }

        return best_coverage

    @staticmethod
    def calculate_distance(lat1: float, lng1: float, lat2: float, lng2: float) -> float:
        """Calculate distance between two points in meters"""
        R = 6371000  # Earth's radius in meters

        lat1_rad = math.radians(lat1)
        lat2_rad = math.radians(lat2)
        delta_lat = math.radians(lat2 - lat1)
        delta_lng = math.radians(lng2 - lng1)

        a = math.sin(delta_lat / 2) * math.sin(delta_lat / 2) + math.cos(
            lat1_rad
        ) * math.cos(lat2_rad) * math.sin(delta_lng / 2) * math.sin(delta_lng / 2)

        c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
        return R * c

    @staticmethod
    def generate_heatmap_data(towers: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Generate heatmap data for network coverage"""
        heatmap_points = []

        # Generate grid points for heatmap
        for tower in towers:
            center_lat = tower["latitude"]
            center_lng = tower["longitude"]
            radius_deg = tower["coverage_radius"] / 111000  # Convert meters to degrees

            # Generate points in a grid around the tower
            for i in range(-10, 11, 2):
                for j in range(-10, 11, 2):
                    lat = center_lat + (i * radius_deg / 10)
                    lng = center_lng + (j * radius_deg / 10)

                    distance = MapService.calculate_distance(
                        center_lat, center_lng, lat, lng
                    )

                    if distance <= tower["coverage_radius"]:
                        intensity = max(0, 1 - (distance / tower["coverage_radius"]))

                        heatmap_points.append(
                            {
                                "lat": lat,
                                "lng": lng,
                                "intensity": intensity,
                                "provider": tower["provider"],
                                "signal_strength": tower["signal_strength"]
                                - (distance / tower["coverage_radius"]) * 30,
                            }
                        )

        return heatmap_points


map_service = MapService()
