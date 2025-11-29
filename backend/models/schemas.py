from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime
from enum import Enum

# Enums
class EntryType(str, Enum):
    EARNING = "earning"
    EXPENSE = "expense"

class ExpenseType(str, Enum):
    FUEL = "fuel"
    SERVICE = "service"
    REPAIRS = "repairs"
    PENALTIES = "penalties"
    TOLLS = "tolls"
    TIPS = "tips"
    MISC = "misc"

class VehicleType(str, Enum):
    BIKE = "bike"
    EV = "ev"
    SCOOTER = "scooter"
    CAR = "car"

class TaxRegime(str, Enum):
    OLD = "old"
    NEW = "new"

# User Models
class UserBase(BaseModel):
    name: str
    phone: str = Field(..., pattern=r'^[6-9]\d{9}$')
    email: Optional[EmailStr] = None
    vehicleType: VehicleType = VehicleType.BIKE
    fuelCostPerKm: float = 5.0
    workingHoursPerWeek: int = 40
    taxSlab: TaxRegime = TaxRegime.NEW

class UserCreate(UserBase):
    password: str = Field(..., min_length=6)

class UserLogin(BaseModel):
    phoneOrEmail: str
    password: str

class UserResponse(UserBase):
    id: str
    createdAt: datetime
    updatedAt: datetime
    
    class Config:
        from_attributes = True

# Platform Models
class PlatformBase(BaseModel):
    name: str
    logo: Optional[str] = None

class PlatformCreate(PlatformBase):
    pass

class PlatformResponse(PlatformBase):
    id: str
    userId: str
    createdAt: datetime
    
    class Config:
        from_attributes = True

# Entry Models
class EntryBase(BaseModel):
    type: EntryType
    date: datetime
    time: str
    platformId: str
    amount: float = Field(..., gt=0)
    distance: Optional[float] = None
    expenseType: Optional[ExpenseType] = None
    notes: Optional[str] = None
    receiptUrl: Optional[str] = None

class EntryCreate(EntryBase):
    pass

class EntryUpdate(BaseModel):
    type: Optional[EntryType] = None
    date: Optional[datetime] = None
    time: Optional[str] = None
    platformId: Optional[str] = None
    amount: Optional[float] = None
    distance: Optional[float] = None
    expenseType: Optional[ExpenseType] = None
    notes: Optional[str] = None
    receiptUrl: Optional[str] = None

class EntryResponse(EntryBase):
    id: str
    userId: str
    createdAt: datetime
    updatedAt: datetime
    
    class Config:
        from_attributes = True

# Dashboard Models
class DashboardStats(BaseModel):
    todayEarnings: float
    weekEarnings: float
    monthEarnings: float
    totalExpenses: float
    netSavings: float
    platformBreakdown: List[dict]
    expenseBreakdown: List[dict]

# Forecast Models
class ForecastData(BaseModel):
    date: datetime
    predicted: float
    confidence: float
    lowerBound: float
    upperBound: float

class ForecastResponse(BaseModel):
    next1Day: float
    next7Days: float
    next30Days: float
    confidence: float
    data: List[ForecastData]
    createdAt: datetime

# Rate Card Models
class RateCard(BaseModel):
    platform: str
    baseFee: float
    perKmPayout: float
    minDistance: float
    maxDistance: Optional[float] = None
    incentives: Optional[dict] = None
    paymentFrequency: str
    city: Optional[str] = None
    notes: Optional[str] = None

# Savings Models
class SavingsRule(BaseModel):
    id: str
    name: str
    enabled: bool
    amount: float
    description: str

class SavingsGoal(BaseModel):
    name: str
    targetAmount: float
    currentAmount: float
    targetDate: datetime
    description: Optional[str] = None

class SavingsGoalCreate(SavingsGoal):
    pass

class SavingsGoalResponse(SavingsGoal):
    id: str
    userId: str
    createdAt: datetime
    
    class Config:
        from_attributes = True

# Tax Models
class TaxEstimate(BaseModel):
    annualIncome: float
    taxRegime: TaxRegime
    estimatedTax: float
    breakdown: dict
    deductions: Optional[dict] = None

# Auth Models
class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

class TokenData(BaseModel):
    userId: Optional[str] = None

