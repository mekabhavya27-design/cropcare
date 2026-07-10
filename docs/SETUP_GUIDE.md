# CropCare Setup & Installation Guide

## Prerequisites

### Required Software
- Node.js v16+ ([Download](https://nodejs.org/))
- MongoDB ([Download](https://www.mongodb.com/try/download/community))
- Git ([Download](https://git-scm.com/))
- npm or yarn (comes with Node.js)

### Optional
- Docker & Docker Compose (for containerized setup)
- Postman (for API testing)

---

## Step 1: Clone Repository

```bash
git clone https://github.com/mekabhavya27-design/CropCare.git
cd CropCare
```

---

## Step 2: Set Up Backend (Server)

### 2.1 Navigate to Server Directory
```bash
cd server
```

### 2.2 Install Dependencies
```bash
npm install
```

### 2.3 Create Environment File
```bash
cp .env.example .env
```

### 2.4 Configure .env
Edit `.env` file with your configuration:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/cropcare
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
OPENAI_API_KEY=sk-your-openai-api-key-here
GOOGLE_SPEECH_API_KEY=your-google-speech-api-key
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

### 2.5 Get API Keys

#### OpenAI API Key
1. Go to https://platform.openai.com/account/api-keys
2. Create new secret key
3. Copy and paste in .env

#### Google Speech API Key
1. Go to https://cloud.google.com/speech-to-text/docs
2. Create project and enable API
3. Generate service account key

### 2.6 Start MongoDB

#### On Windows:
```bash
mongod
```

#### On Mac/Linux:
```bash
mongod --dbpath /path/to/data
```

### 2.7 Run Server

**Development Mode:**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

You should see:
```
🚀 CropCare Server running on port 5000
📋 Environment: development
🌐 Client URL: http://localhost:3000
```

---

## Step 3: Set Up Frontend (Client)

### 3.1 Open New Terminal & Navigate to Client
```bash
cd client
```

### 3.2 Install Dependencies
```bash
npm install
```

### 3.3 Create Environment File
```bash
cp .env.example .env
```

### 3.4 Configure .env
```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_SOCKET_URL=http://localhost:5000
```

### 3.5 Start Development Server
```bash
npm start
```

Your browser should open automatically at `http://localhost:3000`

---

## Step 4: Test the Application

### 4.1 Register New Account
1. Click "Get Started" on landing page
2. Fill in the registration form
3. Select role: Farmer, Officer, or Beginner
4. Click "Create Account"

### 4.2 Login
1. Use your email and password
2. You'll be redirected to your role-specific dashboard

### 4.3 Test Features

#### For Farmers:
- Start AI chat about farming
- Report a problem
- Request government funds

#### For Officers:
- View farmer problems
- Assign problems to yourself
- Provide solutions
- Approve/Reject fund requests

#### For Beginners:
- Chat with AI for learning
- View seasonal crop recommendations
- Read helpful farming tips

---

## Docker Setup (Alternative)

### 4.1 Prerequisites
- Docker installed
- Docker Compose installed

### 4.2 Build and Run
```bash
docker-compose up --build
```

This will:
- Start MongoDB on port 27017
- Start Backend server on port 5000
- Start Frontend on port 3000

### 4.3 Access Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- MongoDB: localhost:27017

### 4.4 Stop Containers
```bash
docker-compose down
```

---

## Database Setup

### Create Collections
MongoDB will automatically create collections when you:
1. Register a user
2. Create a problem
3. Start a chat

### Sample Data (Optional)
You can create sample data by running:
```bash
# This would be a seed script if created
node scripts/seedDatabase.js
```

---

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000
# Windows:
taskkill /PID <pid> /F

# Mac/Linux:
kill -9 <pid>
```

### MongoDB Connection Error
```
❌ Database Connection Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution:** Make sure MongoDB is running:
```bash
mongod
```

### OpenAI API Key Error
```
❌ Error: API key not found
```

**Solution:** 
1. Check .env file has OPENAI_API_KEY
2. Verify API key is valid
3. Check API key has usage credits

### npm install fails
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules

# Reinstall
npm install
```

---

## Project Structure

```
CropCare/
├── server/
│   ├── models/          # Database schemas
│   ├── routes/          # API endpoints
│   ├── middleware/      # Express middleware
│   ├── index.js         # Server entry point
│   └── package.json
│
├── client/
│   ├── src/
│   │   ├── pages/       # React pages/dashboards
│   │   ├── components/  # Reusable components
│   │   ├── redux/       # State management
│   │   ├── services/    # API services
│   │   ├── App.jsx      # Main app component
│   │   └── index.jsx    # Entry point
│   └── package.json
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## Development Tips

### Hot Reload
- Frontend automatically reloads on file changes
- Backend requires restart with `npm run dev` for changes

### Debugging
- Use browser DevTools (F12) for frontend debugging
- Use `console.log()` for backend debugging
- Check terminal for server errors

### Testing API
Use Postman:
1. Import API endpoints
2. Set Authorization header with JWT token
3. Test endpoints

---

## Next Steps

1. Read [API Documentation](./API_DOCUMENTATION.md)
2. Check [Deployment Guide](./DEPLOYMENT.md)
3. Review main [README.md](../README.md)
4. Start building features!

---

## Support

If you encounter issues:
1. Check error messages carefully
2. Search the GitHub issues
3. Create a new issue with details
4. Contact: support@cropcare.com
