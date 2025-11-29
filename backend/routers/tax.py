from fastapi import APIRouter, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from datetime import datetime
from bson import ObjectId

from database import get_database
from models.schemas import TaxEstimate
from routers.auth import get_current_user

router = APIRouter()

@router.post("/estimate", response_model=TaxEstimate)
async def estimate_tax(
    annual_income: float,
    tax_regime: str = "new",
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Estimate tax liability"""
    # Calculate tax based on Indian tax slabs
    if tax_regime == "new":
        # New regime (2024-25)
        if annual_income <= 300000:
            tax = 0
        elif annual_income <= 700000:
            tax = (annual_income - 300000) * 0.05
        elif annual_income <= 1000000:
            tax = 20000 + (annual_income - 700000) * 0.10
        elif annual_income <= 1200000:
            tax = 50000 + (annual_income - 1000000) * 0.15
        elif annual_income <= 1500000:
            tax = 80000 + (annual_income - 1200000) * 0.20
        else:
            tax = 140000 + (annual_income - 1500000) * 0.30
    else:
        # Old regime
        if annual_income <= 250000:
            tax = 0
        elif annual_income <= 500000:
            tax = (annual_income - 250000) * 0.05
        elif annual_income <= 1000000:
            tax = 12500 + (annual_income - 500000) * 0.20
        else:
            tax = 112500 + (annual_income - 1000000) * 0.30
    
    breakdown = {
        "annualIncome": annual_income,
        "taxLiability": tax,
        "effectiveRate": (tax / annual_income * 100) if annual_income > 0 else 0
    }
    
    return {
        "annualIncome": annual_income,
        "taxRegime": tax_regime,
        "estimatedTax": tax,
        "breakdown": breakdown,
        "deductions": None
    }

