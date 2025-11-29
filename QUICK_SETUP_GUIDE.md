# 🚀 Quick Setup Guide

## MongoDB URI Configuration

### Where to Add MongoDB URI:

**Location:** `backend/.env` file

The `.env` file should contain:
```env
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=gig_finance
SECRET_KEY=your-secret-key-here
```

### Setup Options:

#### Option 1: Local MongoDB (Docker - Easiest)
```bash
# Start MongoDB in Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Use this in backend/.env:
MONGODB_URL=mongodb://localhost:27017
```

#### Option 2: MongoDB Atlas (Cloud - Free)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Use in `backend/.env`:
```
MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
```

## Complete Setup Steps:

### 1. Backend Setup
```bash
# Navigate to backend
cd backend

# Create .env file (if not exists)
# Copy from .env.example or create manually

# Install dependencies
pip install -r requirements.txt

# Generate secret key
python -c "import secrets; print(secrets.token_urlsafe(32))"
# Copy output to SECRET_KEY in .env

# Start MongoDB (if using Docker)
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Start backend
uvicorn main:app --reload
```

### 2. Frontend Setup
```bash
# In root directory
# Create .env.local (already created for you)
# It contains: NEXT_PUBLIC_API_URL=http://localhost:8000/api

# Install dependencies (if not done)
npm install

# Start frontend
npm run dev
```

### 3. Verify Everything Works

1. **Backend Health Check:**
   - Visit: http://localhost:8000/health
   - Should return: `{"status": "healthy", ...}`

2. **Backend API Docs:**
   - Visit: http://localhost:8000/docs
   - Should show Swagger UI

3. **Frontend:**
   - Visit: http://localhost:3000
   - Should load the app

## ✅ Checklist:

- [ ] MongoDB running (local or Atlas)
- [ ] `backend/.env` file created with MONGODB_URL
- [ ] `backend/.env` has SECRET_KEY (generated)
- [ ] Python dependencies installed (`pip install -r requirements.txt`)
- [ ] Backend starts without errors
- [ ] `.env.local` exists in root with API URL
- [ ] Frontend starts without errors
- [ ] Can access http://localhost:8000/docs
- [ ] Can access http://localhost:3000

## 🔧 Troubleshooting:

**MongoDB Connection Error:**
- Check if MongoDB is running: `docker ps` or check MongoDB service
- Verify MONGODB_URL in `.env` is correct
- For Atlas: Check IP whitelist and credentials

**Backend Won't Start:**
- Check all dependencies installed
- Verify `.env` file exists in `backend/` directory
- Check port 8000 is not in use

**Frontend Can't Connect:**
- Verify `.env.local` has correct API URL
- Check backend is running on port 8000
- Check CORS settings in `backend/main.py`

## 📝 Files to Check:

1. `backend/.env` - MongoDB URI and secret key
2. `.env.local` - Frontend API URL
3. `backend/requirements.txt` - Python dependencies
4. `package.json` - Node dependencies

