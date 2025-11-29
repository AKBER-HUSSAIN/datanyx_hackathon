# Gig Finance - Smart Financial Support for Gig Workers

A comprehensive full-stack FinTech application helping gig workers track earnings, expenses, and get ML-powered income forecasts.

## 🚀 Features

- 📊 **Dashboard**: Real-time earnings and expense tracking
- 💰 **Expense Management**: Categorize and analyze expenses
- 📈 **Platform Analytics**: Detailed insights per gig platform
- 🔮 **ML Forecasting**: AI-powered income predictions
- 💳 **Tax Estimation**: Calculate tax liability
- 💵 **Savings & Investments**: Smart savings rules and goals
- 📱 **Mobile-First**: Fully responsive design
- 🌙 **Dark Mode**: Beautiful dark theme support

## 🛠 Tech Stack

### Frontend
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 3
- Radix UI
- Recharts

### Backend
- FastAPI
- Python 3.11+
- MongoDB (Motor async driver)
- JWT Authentication
- XGBoost / Prophet for ML

### ML & Data
- XGBoost for regression
- Prophet for time-series
- Pandas for data processing

## 📁 Project Structure

```
├── app/                    # Next.js app directory
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Dashboard pages
│   ├── platforms/         # Platform management
│   ├── expenses/          # Expense tracking
│   ├── forecast/          # ML forecasts
│   ├── tax/               # Tax estimation
│   ├── savings/           # Savings & investments
│   └── settings/          # User settings
├── components/             # React components
│   ├── ui/                # Base UI components
│   └── ...                # Feature components
├── backend/                # FastAPI backend
│   ├── routers/           # API routes
│   ├── models/            # Data models
│   ├── ml/                # ML models & inference
│   ├── auth/              # Authentication
│   └── database.py        # Database connection
├── lib/                    # Utilities
└── docker-compose.yml      # Docker setup
```

## 🚀 Quick Start

See [SETUP.md](./SETUP.md) for detailed setup instructions.

### Quick Setup

1. **Frontend**:
```bash
npm install
npm run dev
```

2. **Backend**:
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

3. **Docker** (All-in-one):
```bash
docker-compose up
```

## 📊 API Endpoints

- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login
- `GET /api/dashboard/stats` - Dashboard statistics
- `POST /api/entries` - Create entry
- `GET /api/forecast` - Get income forecast
- `GET /api/platforms` - Get platforms
- `POST /api/savings/goals` - Create savings goal
- `POST /api/tax/estimate` - Estimate tax

Full API docs: http://localhost:8000/docs

## 🎨 Design System

- **Primary**: Indigo (#6366f1)
- **Secondary**: Purple (#8b5cf6)
- **Accent**: Amber (#f59e0b)
- **Success**: Emerald (#10b981)
- **Dark Mode**: Full support with smooth transitions

## 🔐 Security

- JWT-based authentication
- Password hashing with bcrypt
- CORS protection
- Input validation with Pydantic
- Rate limiting (to be implemented)

## 📈 ML Forecasting

The system uses:
- **XGBoost**: For regression-based predictions
- **Prophet**: For time-series forecasting
- **Moving Average**: Fallback for cold starts

Models are trained on synthetic gig worker data and can be retrained with real data.

## 🧪 Testing

```bash
# Backend tests
cd backend && pytest

# Frontend tests
npm test
```

## 📝 License

MIT

## 🤝 Contributing

Contributions welcome! Please read the contributing guidelines first.

## 📧 Support

For issues and questions, please open an issue on GitHub.
