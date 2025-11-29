from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from contextlib import asynccontextmanager
import uvicorn
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime, timedelta
from typing import Optional, List
import os
from dotenv import load_dotenv

from routers import auth, entries, dashboard, forecast, platforms, savings, tax, chat
from database import get_database, init_db
from ml.inference import load_ml_models

load_dotenv()

# CORS configuration
origins = [
    "http://localhost:3000",
    "http://localhost:3001",
    "https://yourdomain.com",
]

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await init_db()
    load_ml_models()  # Load ML models on startup
    yield
    # Shutdown
    pass

app = FastAPI(
    title="Gig Finance API",
    description="Smart Financial Support System for Gig Workers",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(entries.router, prefix="/api/entries", tags=["Entries"])
app.include_router(dashboard.router, prefix="/api/dashboard", tags=["Dashboard"])
app.include_router(forecast.router, prefix="/api/forecast", tags=["Forecast"])
app.include_router(platforms.router, prefix="/api/platforms", tags=["Platforms"])
app.include_router(savings.router, prefix="/api/savings", tags=["Savings"])
app.include_router(tax.router, prefix="/api/tax", tags=["Tax"])
app.include_router(chat.router, prefix="/api/chat", tags=["Chat"])

@app.get("/")
async def root():
    return {"message": "Gig Finance API", "version": "1.0.0", "status": "running"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow().isoformat()}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

