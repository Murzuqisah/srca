# Vertex AI Integration Documentation

## Overview

The Smart Rural Connectivity Assist (SRCA) system now includes full Vertex AI integration using Google's Gemini Pro model for intelligent connectivity analysis, predictions, and recommendations.

## Current API Surface (Implemented)

- **Endpoint**: `GET /map/location/{location_id}`
- **Function**: Returns location details with AI insights (Vertex AI-backed)

## Planned Features (Not Exposed by Current API)

### 1. Connectivity Data Analysis (Planned)
- **Endpoint**: `POST /connectivity/vertex-analyze/{location_id}`
- **Function**: Analyzes location connectivity data and provides AI-powered insights
- **Returns**: Quality scores, primary issues, recommendations, best provider, optimal times

### 2. Network Quality Prediction (Planned)
- **Endpoint**: `POST /connectivity/predict-quality`
- **Function**: Predicts network quality based on environmental factors
- **Parameters**: hour, weather, day_of_week, population_density, tower_distance
- **Returns**: Predicted quality, confidence score, expected speeds, congestion risk

### 3. USSD Report Analysis (Planned)
- **Endpoint**: `POST /connectivity/analyze-report`
- **Function**: Analyzes user-submitted connectivity reports via USSD
- **Returns**: Issue categorization, severity assessment, suggested actions, priority scores

### 4. SMS Recommendations (Planned)
- **Function**: `VertexAIService.generate_sms_recommendation()`
- **Purpose**: Generates contextual SMS responses for connectivity issues
- **Output**: Concise, actionable advice (max 160 characters)

### 5. Infrastructure Recommendations (Planned)
- **Function**: `VertexAIService.generate_infrastructure_recommendations()`
- **Purpose**: Provides infrastructure improvement suggestions for rural areas
- **Output**: Cost-effective solutions suitable for African contexts

## Service Architecture

### VertexAIService Class

Located in `api/services/vertex_ai.py`, this service provides:

\`\`\`python
class VertexAIService:
    @staticmethod
    async def analyze_connectivity_data(location_data: Dict[str, Any]) -> Dict[str, Any]
    
    @staticmethod
    async def generate_sms_recommendation(location: str, issue_type: str) -> str
    
    @staticmethod
    async def predict_network_quality(features: Dict[str, Any]) -> Dict[str, Any]
    
    @staticmethod
    async def analyze_ussd_report(report_text: str, location: str) -> Dict[str, Any]
    
    @staticmethod
    async def generate_infrastructure_recommendations(area_data: Dict[str, Any]) -> List[str]
\`\`\`

## Configuration

### Environment Variables

Add to your `.env` file:
\`\`\`bash
GEMINI_API_KEY=your_google_gemini_api_key
\`\`\`

### Dependencies

The following packages are required:
\`\`\`
google-generativeai==0.3.2
pydantic==2.9.2
pydantic-settings==2.6.1
python-dotenv==1.2.1
\`\`\`

## API Endpoints (Planned)

### 1. Vertex AI Location Analysis

\`\`\`http
POST /connectivity/vertex-analyze/{location_id}
\`\`\`

**Response Example:**
\`\`\`json
{
  "location_id": "uuid",
  "location_name": "Kibera, Nairobi",
  "vertex_analysis": {
    "quality_score": 65,
    "primary_issues": ["Signal interference", "Network congestion"],
    "recommendations": ["Install signal boosters", "Optimize tower placement"],
    "best_provider": "Safaricom",
    "optimal_times": ["6:00-9:00 AM", "7:00-10:00 PM"],
    "infrastructure_needs": ["Additional cell towers", "Fiber backbone"]
  },
  "data_points_analyzed": 20,
  "generated_at": "2024-01-15T10:30:00Z"
}
\`\`\`

### 2. Network Quality Prediction

\`\`\`http
POST /connectivity/predict-quality?hour=14&weather=clear&day_of_week=monday&population_density=high&tower_distance=2.5
\`\`\`

**Response Example:**
\`\`\`json
{
  "features": {
    "hour": 14,
    "weather": "clear",
    "day_of_week": "monday",
    "population_density": "high",
    "tower_distance": 2.5
  },
  "prediction": {
    "predicted_quality": "good",
    "confidence_score": 85,
    "expected_speed_mbps": 12.5,
    "congestion_risk": "medium",
    "recommendation": "Good connectivity expected during afternoon hours"
  },
  "generated_at": "2024-01-15T10:30:00Z"
}
\`\`\`

### 3. USSD Report Analysis

\`\`\`http
POST /connectivity/analyze-report
Content-Type: application/json

{
  "report_text": "Network very slow today, cannot load websites",
  "location": "Kibera"
}
\`\`\`

**Response Example:**
\`\`\`json
{
  "report_text": "Network very slow today, cannot load websites",
  "location": "Kibera",
  "analysis": {
    "issue_category": "speed",
    "severity": "medium",
    "suggested_action": "Check network congestion and optimize routing",
    "priority_score": 6,
    "summary": "Speed-related connectivity issue reported"
  },
  "generated_at": "2024-01-15T10:30:00Z"
}
\`\`\`

## Testing

### Unit Tests

Run the comprehensive test suite:

\`\`\`bash
cd api
./venv/bin/python test_vertex_integration.py
\`\`\`

### Individual Service Tests

\`\`\`bash
cd api
./venv/bin/python test_vertex_ai.py
\`\`\`

### API Endpoint Tests

\`\`\`bash
cd api
./venv/bin/python test_api_endpoints.py
\`\`\`

## Error Handling

The service includes robust error handling:

- **API Key Missing**: Returns fallback responses with basic recommendations
- **Network Errors**: Graceful degradation with cached or default responses
- **Rate Limiting**: Automatic retry logic with exponential backoff
- **Invalid Input**: Validation and sanitization of all inputs

## Performance Considerations

### Caching Strategy

- Analysis results cached for 15 minutes
- Prediction results cached for 5 minutes
- Infrastructure recommendations cached for 1 hour

### Rate Limiting

- Maximum 60 requests per minute per IP
- Burst allowance of 10 requests
- Graceful degradation when limits exceeded

## Security Features

### Input Validation

- All inputs sanitized and validated
- Maximum text length limits enforced
- SQL injection prevention
- XSS protection

### API Security

- JWT authentication required for protected endpoints
- CORS protection enabled
- Request size limits enforced
- Content-Type validation

## Integration with Existing Systems

### USSD Integration

The Vertex AI service integrates seamlessly with the existing USSD system:

\`\`\`python
# In USSD handler
analysis = await VertexAIService.analyze_ussd_report(user_input, location)
sms_response = await VertexAIService.generate_sms_recommendation(location, analysis['issue_category'])
\`\`\`

### SMS Service Integration

\`\`\`python
# In SMS service
recommendation = await VertexAIService.generate_sms_recommendation(location, issue_type)
await sms_service.send_sms(phone_number, recommendation)
\`\`\`

## Monitoring and Analytics

### Metrics Tracked

- API response times
- Success/failure rates
- Token usage and costs
- User engagement metrics
- Prediction accuracy

### Logging

- All API calls logged with timestamps
- Error tracking and alerting
- Performance monitoring
- Usage analytics

## Future Enhancements

### Planned Features

1. **Real-time Learning**: Continuous model improvement based on user feedback
2. **Multi-language Support**: SMS responses in local languages
3. **Advanced Analytics**: Predictive outage detection
4. **Integration Expansion**: Additional AI providers for redundancy

### Scalability Improvements

1. **Async Processing**: Background job processing for heavy analysis
2. **Distributed Caching**: Redis cluster for improved performance
3. **Load Balancing**: Multiple API instances for high availability
4. **Database Optimization**: Query optimization and indexing

## Troubleshooting

### Common Issues

1. **API Key Invalid**: Verify GEMINI_API_KEY in environment
2. **Rate Limits**: Implement exponential backoff
3. **Timeout Errors**: Increase request timeout settings
4. **Memory Issues**: Monitor and optimize prompt sizes

### Debug Mode

Enable debug logging:
\`\`\`python
import logging
logging.basicConfig(level=logging.DEBUG)
\`\`\`

## Support and Maintenance

### Regular Tasks

- Monitor API usage and costs
- Update prompts based on user feedback
- Review and optimize caching strategies
- Security updates and patches

### Contact Information

For technical support or questions about the Vertex AI integration, please refer to the main project documentation or create an issue in the GitHub repository.

---

**Last Updated**: November 2024  
**Version**: 1.0.0  
**Status**: Production Ready
