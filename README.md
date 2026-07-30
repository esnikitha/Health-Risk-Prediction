# Personalized Health Risk Prediction System
An end-to-end Machine Learning healthcare platform that predicts individual chronic disease risks using vital parameters and provides Explainable AI (SHAP) feature attributions, clinical AI narratives, WHO BMI calculations, and downloadable PDF reports.

## Key Features
- **Multi-Disease Prediction**: Evaluates risks for Heart Disease, Type 2 Diabetes, Cerebrovascular Stroke, Hypertension, and Chronic Kidney Disease.
- **Explainable AI (SHAP)**: Provides quantitative feature importance attributions, identifying top positive risk drivers and protective factors.
- **Clinical AI Assistant**: Generates compassionate clinical narratives powered by Gemini models with offline rule-based fallbacks.
- **Interactive Dashboards**: Longitudinal risk tracking and biomarker trends powered by Recharts.
- **Export & Report Dispatches**: Generates professional diagnostic PDF reports and offers email distribution.
- **Clean Backend Architecture**: Express REST API organized into controllers, routes, services, repositories, validators, and security middlewares.
- **Security Hardened**: JWT authentication, bcrypt password hashing, input validation, rate limiting, and CORS headers.

## System Architecture
```text
[ React SPA Frontend ]
       │
       ▼ (HTTPS REST API / JSON)
[ Express Server Layer ]
  ├── Middleware (JWT, Rate Limit, Error Handling)
  ├── Routes (Auth, Predict, History, Report)
  ├── Controllers
  ├── Services (ML Service, Gemini Clinical AI, User Service)
  └── Repository (Local JSON Persistent Storage)
```
## Quick Start (Local Development)
### Prerequisites
- Node.js 20+
- npm
### Installation
```bash
# Clone repository
git clone https://github.com/your-username/health-risk-prediction-system.git
cd health-risk-prediction-system
# Install dependencies
npm install
# Start development server
npm run dev
```
Access the application at `http://localhost:3000`.

## Docker Deployment
```bash
# Build and launch with Docker Compose
docker-compose up --build -d
```

## Testing

```bash
npx tsx tests/ml_engine.test.ts
```

## Medical Disclaimer
*This application is intended for educational and research purposes only. It should not be used for medical diagnosis or treatment decisions. Always consult a qualified healthcare professional.*
