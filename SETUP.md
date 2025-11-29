# Complete Setup Guide

## Prerequisites

- Node.js 18+ and npm
- Python 3.11+
- MongoDB (local or Atlas)
- Docker (optional, for containerized setup)

## Quick Start

### 1. Frontend Setup

```bash
# Install dependencies
npm install

# Create .env.local file
echo "NEXT_PUBLIC_API_URL=http://localhost:8000/api" > .env.local

# Run development server
npm run dev
```

Frontend will be available at: http://localhost:3000

### 2. Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env with your MongoDB connection string

# Start MongoDB (if using Docker)
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Run backend server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend API will be available at: http://localhost:8000

### 3. Using Docker Compose (Recommended)

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### Backend (backend/.env)
```
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=gig_finance
SECRET_KEY=your-secret-key-min-32-chars
ENVIRONMENT=development
```

## ML Model Training

```bash
cd backend

# Place your synthetic dataset at: data/GigEC_Final_Synthetic_Dataset.csv

# Train models
python ml/train_model.py
```

## API Documentation

Once the backend is running, visit:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Testing

### Backend Tests
```bash
cd backend
pytest
```

### Frontend Tests
```bash
npm test
```

## Production Deployment

See `DEPLOYMENT.md` for detailed deployment instructions.

