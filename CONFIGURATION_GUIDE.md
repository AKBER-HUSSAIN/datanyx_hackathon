# 🔧 Configuration Guide

## MongoDB URI Setup

### ✅ YES, you need to add MongoDB URI

**Location:** Create `backend/.env` file

### Step-by-Step:

#### 1. Create Backend Environment File

Create a file named `.env` in the `backend/` directory with this content:

```env
# MongoDB Configuration
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=gig_finance

# JWT Secret Key (IMPORTANT: Generate a secure one!)
SECRET_KEY=your-secret-key-min-32-characters-long

# Environment
ENVIRONMENT=development
```

#### 2. Choose Your MongoDB Option:

**Option A: Local MongoDB (Docker - Recommended for Development)**
```bash
# Start MongoDB container
docker run -d -p 27017:27017 --name mongodb mongo:latest

# In backend/.env use:
MONGODB_URL=mongodb://localhost:27017
```

**Option B: MongoDB Atlas (Cloud - Free Tier Available)**
1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string from Atlas dashboard
4. In `backend/.env` use:
```env
MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
```

#### 3. Generate Secret Key

Run this command to generate a secure secret key:
```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

Copy the output and paste it as `SECRET_KEY` in `backend/.env`

## Frontend Configuration

Create `.env.local` in the **root directory** (not in backend):

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## Complete Checklist

### Backend Setup:
- [ ] Create `backend/.env` file
- [ ] Add `MONGODB_URL` (local or Atlas)
- [ ] Add `DATABASE_NAME=gig_finance`
- [ ] Generate and add `SECRET_KEY`
- [ ] Install Python dependencies: `pip install -r requirements.txt`
- [ ] Start MongoDB (Docker or local service)
- [ ] Test: `uvicorn main:app --reload`

### Frontend Setup:
- [ ] Create `.env.local` in root directory
- [ ] Add `NEXT_PUBLIC_API_URL=http://localhost:8000/api`
- [ ] Install dependencies: `npm install`
- [ ] Test: `npm run dev`

## Quick Test Commands

### Test MongoDB Connection:
```bash
# If using Docker:
docker ps | grep mongodb

# Test connection:
python -c "from motor.motor_asyncio import AsyncIOMotorClient; import asyncio; asyncio.run(AsyncIOMotorClient('mongodb://localhost:27017').admin.command('ping'))"
```

### Test Backend:
```bash
cd backend
uvicorn main:app --reload
# Should see: ✅ Connected to MongoDB
```

### Test Frontend:
```bash
npm run dev
# Visit: http://localhost:3000
```

## File Structure

```
app/
├── backend/
│   ├── .env              ← CREATE THIS FILE (MongoDB URI here)
│   ├── main.py
│   └── ...
├── .env.local             ← CREATE THIS FILE (API URL here)
├── package.json
└── ...
```

## Important Notes

1. **`.env` files are gitignored** - They won't be committed to git (this is good for security)
2. **Never commit secrets** - Keep `.env` files local
3. **MongoDB must be running** before starting backend
4. **Backend must be running** before frontend can connect

## Troubleshooting

**"Failed to connect to MongoDB"**
- Check MongoDB is running: `docker ps` or check MongoDB service
- Verify `MONGODB_URL` in `backend/.env` is correct
- For Atlas: Check network access and credentials

**"Module not found" errors**
- Run: `pip install -r backend/requirements.txt`
- Make sure you're in a virtual environment

**Frontend can't connect to API**
- Check backend is running on port 8000
- Verify `.env.local` has correct URL
- Check CORS settings in `backend/main.py`

