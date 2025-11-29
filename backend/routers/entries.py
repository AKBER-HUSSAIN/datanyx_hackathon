from fastapi import APIRouter, Depends, HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List, Optional
from datetime import datetime, timedelta
from bson import ObjectId

from database import get_database
from models.schemas import EntryCreate, EntryUpdate, EntryResponse
from models.database import EntryModel
from routers.auth import get_current_user

router = APIRouter()

@router.post("", response_model=EntryResponse, status_code=status.HTTP_201_CREATED)
async def create_entry(
    entry_data: EntryCreate,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Create a new entry"""
    entry_dict = entry_data.dict()
    entry_dict["userId"] = current_user["id"]
    
    # Validate platform exists
    try:
        platform = await db.platforms.find_one({"_id": ObjectId(entry_dict["platformId"])})
        if not platform:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Platform not found"
            )
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid platform ID"
        )
    
    entry = await EntryModel.create_entry(db, entry_dict)
    return entry

@router.get("", response_model=List[EntryResponse])
async def get_entries(
    limit: int = 100,
    skip: int = 0,
    start_date: Optional[datetime] = None,
    end_date: Optional[datetime] = None,
    entry_type: Optional[str] = None,
    platform_id: Optional[str] = None,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get user entries with filters"""
    query = {"userId": ObjectId(current_user["id"])}
    
    if start_date or end_date:
        query["date"] = {}
        if start_date:
            query["date"]["$gte"] = start_date
        if end_date:
            query["date"]["$lte"] = end_date
    
    if entry_type:
        query["type"] = entry_type
    
    if platform_id:
        query["platformId"] = ObjectId(platform_id)
    
    entries = await db.entries.find(query).sort("date", -1).limit(limit).skip(skip).to_list(length=limit)
    return [EntryModel.entry_helper(entry) for entry in entries]

@router.get("/{entry_id}", response_model=EntryResponse)
async def get_entry(
    entry_id: str,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get a specific entry"""
    entry = await EntryModel.get_entry_by_id(db, entry_id)
    if not entry:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Entry not found"
        )
    
    if entry["userId"] != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to access this entry"
        )
    
    return entry

@router.put("/{entry_id}", response_model=EntryResponse)
async def update_entry(
    entry_id: str,
    entry_update: EntryUpdate,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Update an entry"""
    entry = await EntryModel.get_entry_by_id(db, entry_id)
    if not entry:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Entry not found"
        )
    
    if entry["userId"] != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this entry"
        )
    
    update_data = entry_update.dict(exclude_unset=True)
    update_data["updatedAt"] = datetime.utcnow()
    
    if "platformId" in update_data:
        update_data["platformId"] = ObjectId(update_data["platformId"])
    
    updated_entry = await db.entries.find_one_and_update(
        {"_id": ObjectId(entry_id)},
        {"$set": update_data},
        return_document=True
    )
    
    return EntryModel.entry_helper(updated_entry)

@router.delete("/{entry_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_entry(
    entry_id: str,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Delete an entry"""
    entry = await EntryModel.get_entry_by_id(db, entry_id)
    if not entry:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Entry not found"
        )
    
    if entry["userId"] != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this entry"
        )
    
    await db.entries.delete_one({"_id": ObjectId(entry_id)})
    return None

