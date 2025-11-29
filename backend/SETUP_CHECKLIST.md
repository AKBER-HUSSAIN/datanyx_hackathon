# Backend Setup Checklist

## ✅ Step 1: Create Environment File

Create a `.env` file in the `backend/` directory:

```bash
cd backend
cp .env.example .env
```

Then edit `.env` with your configuration.

## ✅ Step 2: MongoDB Setup

### Option A: Local MongoDB

1. **Install MongoDB locally** or use Docker:
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

2. **In `.env` file, use:**
```
MONGODB_URL=mongodb://localhost:27017
```

### Option B: MongoDB Atlas (Cloud - Recommended)

1. **Create free account** at https://www.mongodb.com/cloud/atlas
2. **Create a cluster** (free tier available)
3. **Get connection string** from Atlas dashboard
4. **In `.env` file, use:**
```
MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
```

Replace `username` and `password` with your Atlas credentials.

## ✅ Step 3: Generate Secret Key

Generate a secure JWT secret key:

```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

Copy the output and paste it in `.env`:
```
SECRET_KEY=your-generated-secret-key-here
```

## ✅ Step 4: Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

Or use virtual environment (recommended):
```bash
python -m venv venv
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

pip install -r requirements.txt
```

## ✅ Step 5: Verify Setup

1. **Check MongoDB connection:**
```bash
# If using Docker:
docker ps | grep mongodb

# Or test connection:
python -c "from motor.motor_asyncio import AsyncIOMotorClient; import asyncio; asyncio.run(AsyncIOMotorClient('mongodb://localhost:27017').admin.command('ping'))"
```

2. **Start the backend:**
```bash
cd backend
uvicorn main:app --reload
```

You should see:
```
✅ Connected to MongoDB
✅ Database indexes created
✅ ML models loaded
INFO:     Uvicorn running on http://127.0.0.0:8000
```

3. **Test the API:**
- Visit: http://localhost:8000/docs
- Or: http://localhost:8000/health

## ✅ Step 6: Frontend Configuration

Create `.env.local` in the root directory:

```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## 🔍 Common Issues

### MongoDB Connection Failed
- Check if MongoDB is running: `docker ps` or `mongod --version`
- Verify connection string in `.env`
- Check firewall/network settings

### Import Errors
- Make sure you're in the backend directory
- Activate virtual environment if using one
- Reinstall dependencies: `pip install -r requirements.txt`

### Port Already in Use
- Change port in `main.py` or use: `uvicorn main:app --port 8001`

## 📝 Quick Test

After setup, test registration:
```bash
curl -X POST "http://localhost:8000/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "phone": "9876543210",
    "password": "test123",
    "email": "test@example.com"
  }'
```

