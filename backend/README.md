# Gig Finance Backend API

FastAPI backend for Smart Financial Support System for Gig Workers.

## Setup

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Environment

Create a `.env` file:

```bash
cp .env.example .env
```

Edit `.env` with your MongoDB connection string and secret key.

### 3. Start MongoDB

Using Docker:
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

Or use MongoDB Atlas connection string in `.env`.

### 4. Train ML Models (Optional)

```bash
python backend/ml/train_model.py
```

### 5. Run Server

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Or using Docker:
```bash
docker build -t gig-finance-backend .
docker run -p 8000:8000 gig-finance-backend
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Entries
- `POST /api/entries` - Create entry
- `GET /api/entries` - Get entries (with filters)
- `GET /api/entries/{id}` - Get entry
- `PUT /api/entries/{id}` - Update entry
- `DELETE /api/entries/{id}` - Delete entry

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

### Forecast
- `GET /api/forecast` - Get income forecast

### Platforms
- `POST /api/platforms` - Create platform
- `GET /api/platforms` - Get user platforms
- `DELETE /api/platforms/{id}` - Delete platform

### Savings
- `GET /api/savings/rules` - Get savings rules
- `GET /api/savings/goals` - Get savings goals
- `POST /api/savings/goals` - Create savings goal

### Tax
- `POST /api/tax/estimate` - Estimate tax liability

## Rate Cards

Rate cards are stored in `backend/data/rate_cards.json` and used for automatic calculations.

