from datetime import datetime, timedelta

from models.database import Alert, ConnectivityData, Location
from services.database import get_db_session
from services.vertex_ai import VertexAIService
from sqlalchemy import and_, func


class ConnectivityAnalyzer:

    @staticmethod
    async def analyze_location_connectivity(location_id: str) -> Dict[str, Any]:
        """Comprehensive connectivity analysis for a location"""
        async with get_db_session() as session:
            # Get location data
            location = await session.get(Location, location_id)
            if not location:
                return {"error": "Location not found"}

            # Get recent connectivity data (last 7 days)
            week_ago = datetime.utcnow() - timedelta(days=7)
            connectivity_data = await session.execute(
                session.query(ConnectivityData)
                .filter(
                    and_(
                        ConnectivityData.location_id == location_id,
                        ConnectivityData.timestamp >= week_ago,
                    )
                )
                .all()
            )

            # Prepare data for AI analysis
            location_data = {
                "name": location.name,
                "population": location.population,
                "connectivity_reports": [
                    {
                        "signal_strength": data.signal_strength,
                        "network_type": data.network_type,
                        "download_speed": data.download_speed,
                        "provider": data.provider,
                        "quality_score": data.quality_score,
                    }
                    for data in connectivity_data
                ],
                "network_types": list(
                    set(
                        data.network_type
                        for data in connectivity_data
                        if data.network_type
                    )
                ),
                "avg_signal_strength": (
                    sum(
                        float(data.signal_strength.replace("dBm", ""))
                        for data in connectivity_data
                        if data.signal_strength and "dBm" in data.signal_strength
                    )
                    / len(connectivity_data)
                    if connectivity_data
                    else 0
                ),
            }

            # Get AI analysis
            analysis = await VertexAIService.analyze_connectivity_data(location_data)

            return {
                "location": location.name,
                "analysis": analysis,
                "data_points": len(connectivity_data),
                "analysis_period": "7 days",
            }

    @staticmethod
    async def predict_network_performance(
        location_id: str, hour: int = None
    ) -> Dict[str, Any]:
        """Predict network performance for specific time"""
        if hour is None:
            hour = datetime.now().hour

        async with get_db_session() as session:
            location = await session.get(Location, location_id)
            if not location:
                return {"error": "Location not found"}

            # Get historical data for this hour
            historical_data = await session.execute(
                session.query(ConnectivityData)
                .filter(
                    and_(
                        ConnectivityData.location_id == location_id,
                        func.extract("hour", ConnectivityData.timestamp) == hour,
                    )
                )
                .limit(50)
                .all()
            )

            # Prepare features for prediction
            features = {
                "hour": hour,
                "day_of_week": "weekday" if datetime.now().weekday() < 5 else "weekend",
                "population_density": (
                    "high"
                    if location.population > 50000
                    else "medium" if location.population > 10000 else "low"
                ),
                "recent_issues": [
                    data.quality_score
                    for data in historical_data
                    if data.quality_score < 3.0
                ],
            }

            # Get AI prediction
            prediction = await VertexAIService.predict_network_quality(features)

            return {
                "location": location.name,
                "prediction_time": f"{hour:02d}:00",
                "prediction": prediction,
            }

    @staticmethod
    async def generate_optimization_recommendations(location_id: str) -> List[str]:
        """Generate optimization recommendations for a location"""
        async with get_db_session() as session:
            location = await session.get(Location, location_id)
            if not location:
                return ["Location not found"]

            # Get connectivity issues
            recent_alerts = await session.execute(
                session.query(Alert)
                .filter(and_(Alert.location_id == location_id, Alert.is_active is True))
                .all()
            )

            # Get network performance data
            connectivity_data = await session.execute(
                session.query(ConnectivityData)
                .filter(ConnectivityData.location_id == location_id)
                .order_by(ConnectivityData.timestamp.desc())
                .limit(100)
                .all()
            )

            # Prepare area data
            area_data = {
                "name": location.name,
                "population": location.population,
                "common_issues": [alert.alert_type for alert in recent_alerts],
                "networks": list(
                    set(data.provider for data in connectivity_data if data.provider)
                ),
                "terrain": "mixed",  # Could be enhanced with geographic data
            }

            # Get AI recommendations
            recommendations = (
                await VertexAIService.generate_infrastructure_recommendations(area_data)
            )

            return recommendations

    @staticmethod
    async def process_ussd_report(
        phone_number: str, issue_type: str, location: str
    ) -> Dict[str, Any]:
        """Process and analyze USSD report"""
        # Analyze the report
        analysis = await VertexAIService.analyze_ussd_report(issue_type, location)

        # Generate SMS response
        sms_response = await VertexAIService.generate_sms_recommendation(
            location, issue_type
        )

        # Store in database (would be implemented with actual USSD report model)

        return {
            "analysis": analysis,
            "sms_response": sms_response,
            "status": "processed",
        }

    @staticmethod
    async def get_network_insights(location_id: str) -> Dict[str, Any]:
        """Get comprehensive network insights for dashboard"""
        async with get_db_session() as session:
            location = await session.get(Location, location_id)
            if not location:
                return {"error": "Location not found"}

            # Get various metrics
            total_reports = await session.execute(
                session.query(func.count(ConnectivityData.id)).filter(
                    ConnectivityData.location_id == location_id
                )
            ).scalar()

            avg_quality = await session.execute(
                session.query(func.avg(ConnectivityData.quality_score)).filter(
                    ConnectivityData.location_id == location_id
                )
            ).scalar()

            active_alerts = await session.execute(
                session.query(func.count(Alert.id)).filter(
                    and_(Alert.location_id == location_id, Alert.is_active is True)
                )
            ).scalar()

            # Get provider distribution
            provider_stats = await session.execute(
                session.query(
                    ConnectivityData.provider,
                    func.count(ConnectivityData.id),
                    func.avg(ConnectivityData.quality_score),
                )
                .filter(ConnectivityData.location_id == location_id)
                .group_by(ConnectivityData.provider)
                .all()
            )

            return {
                "location": location.name,
                "total_reports": total_reports,
                "average_quality": round(avg_quality or 0, 2),
                "active_alerts": active_alerts,
                "provider_performance": [
                    {
                        "provider": stat[0],
                        "reports": stat[1],
                        "avg_quality": round(stat[2] or 0, 2),
                    }
                    for stat in provider_stats
                ],
                "last_updated": datetime.utcnow().isoformat(),
            }
