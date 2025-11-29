from motor.motor_asyncio import AsyncIOMotorClient
from pymongo.errors import ConnectionFailure
from typing import Optional
import os
from dotenv import load_dotenv

load_dotenv()

MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
DATABASE_NAME = os.getenv("DATABASE_NAME", "gig_finance")

client: Optional[AsyncIOMotorClient] = None

async def get_database():
    """Get database instance"""
    global client
    if client is None:
        client = AsyncIOMotorClient(MONGODB_URL)
    return client[DATABASE_NAME]

async def init_db():
    """Initialize database connection and create indexes"""
    global client
    try:
        client = AsyncIOMotorClient(MONGODB_URL)
        db = client[DATABASE_NAME]
        
        # Test connection
        await client.admin.command('ping')
        print("✅ Connected to MongoDB")
        
        # Create indexes
        await db.users.create_index("email", unique=True, sparse=True)
        await db.users.create_index("phone", unique=True)
        await db.entries.create_index([("userId", 1), ("date", -1)])
        await db.entries.create_index([("userId", 1), ("platformId", 1), ("date", -1)])
        await db.platforms.create_index([("userId", 1), ("name", 1)], unique=True)
        await db.forecasts.create_index([("userId", 1), ("createdAt", -1)])
        
        print("✅ Database indexes created")
        
    except ConnectionFailure:
        print("❌ Failed to connect to MongoDB")
        raise

async def close_db():
    """Close database connection"""
    global client
    if client:
        client.close()
        print("✅ Database connection closed")

