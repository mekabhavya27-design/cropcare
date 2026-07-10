# 🌾 CropCare - Agricultural AI Platform

![License](https://img.shields.io/badge/license-MIT-green)
![Node.js](https://img.shields.io/badge/node.js-v16+-blue)
![React](https://img.shields.io/badge/React-18+-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-Latest-green)

## 📋 Overview

**CropCare** is a comprehensive full-stack web platform that revolutionizes agricultural practices through AI-powered assistance. It connects farmers, agricultural officers, and beginners in a collaborative ecosystem, providing real-time support, government fund management, and intelligent agricultural guidance.

### 🎯 Key Features

✅ **Three Specialized Dashboards**
- 👨‍🌾 **Farmer Dashboard** - AI chat for plant care, farming, soil management
- 👨‍💼 **Officer Dashboard** - Problem management, fund allocation, farmer support
- 📚 **Beginner Dashboard** - Educational content, seasonal recommendations

✅ **AI-Powered Features**
- 🤖 Real-time conversational AI chatbot
- 🎤 Voice recording and voice-to-text conversion
- 📊 Intelligent problem diagnosis
- 🌱 Seasonal crop recommendations

✅ **Advanced Functionality**
- Real-time WebSocket communication
- Government fund tracking & approval
- Problem reporting with image uploads
- Multi-language support ready
- Role-based access control
- Secure JWT authentication

---

## 🏗️ Architecture

### Tech Stack

**Frontend:**
- React.js 18 + Redux
- Tailwind CSS + Shadcn/ui
- Axios for API calls
- Socket.io Client for real-time updates
- React Router v6

**Backend:**
- Node.js + Express.js
- MongoDB + Mongoose
- OpenAI API (GPT-3.5-turbo)
- Socket.io for WebSockets
- JWT Authentication

**AI & Voice:**
- OpenAI GPT-3.5-turbo for chat
- Web Speech API for voice recording
- Google Cloud Speech-to-Text API

**DevOps:**
- Docker & Docker Compose
- Environment-based configuration
- Production-ready deployment

---

## 📁 Project Structure

```
CropCare/
├── client/                          # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FarmerDashboard/
│   │   │   ├── OfficerDashboard/
│   │   │   ├── BeginnerDashboard/
│   │   │   ├── Chat/
│   │   │   └── Common/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── services/
│   │   ├── utils/
│   │   └── App.jsx
│   ├── package.json
│   └── Dockerfile
│
├── server/                          # Node.js Backend
│   ├── models/
│   │   ├── User.js
│   │   ├── Chat.js
│   │   ├── Problem.js
│   │   └── Fund.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── chat.js
│   │   ├── farmers.js
│   │   ├── officers.js
│   │   ├── problems.js
│   │   └── funds.js
│   ├── middleware/
│   ├── utils/
│   ├── index.js
│   ├── package.json
│   └── Dockerfile
│
├── docs/                            # Documentation
│   ├── API_DOCUMENTATION.md
│   ├── SETUP_GUIDE.md
│   └── DEPLOYMENT.md
│
├── docker-compose.yml
├── .gitignore
└── LICENSE
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js v16+
- MongoDB
- OpenAI API Key
- Docker (optional)

### Installation

#### 1. Clone Repository
```bash
git clone https://github.com/mekabhavya27-design/CropCare.git
cd CropCare
```

#### 2. Backend Setup
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your API keys
npm run dev
```

#### 3. Frontend Setup
```bash
cd client
npm install
npm start
```

#### 4. Docker Setup (Optional)
```bash
docker-compose up --build
```

The application will be available at `http://localhost:3000`

---

## 📚 Dashboard Features

### 👨‍🌾 Farmer Dashboard
- **AI Chat Support**: Real-time conversations about:
  - Plant diseases & treatment
  - Farming techniques
  - Soil management & improvement
  - Crop rotation strategies
- **Voice Recording**: Hands-free voice queries
- **Problem Reporting**: Upload images and describe issues
- **Track Solutions**: View officer responses and recommendations
- **Fund Requests**: Apply for government agricultural funds

### 👨‍💼 Officer Dashboard
- **Problem Management**: View and assign farmer problems
- **Priority Filtering**: Filter by severity (low/medium/high)
- **Provide Solutions**: Give expert recommendations
- **Fund Allocation**: Review and approve fund requests
- **Analytics**: Dashboard with key metrics
- **Farmer Directory**: Connect with local farmers

### 📚 Beginner Dashboard
- **Educational Chatbot**: Learn about:
  - Crop varieties & seasons
  - Best farming practices
  - Crop-specific precautions
  - Soil preparation & maintenance
- **Seasonal Guide**: Recommendations by season
- **Interactive Learning**: Step-by-step guidance
- **Resource Library**: Access to guides and articles

---

## 🔐 Authentication & Security

- JWT-based authentication
- Bcrypt password hashing
- Role-based access control (RBAC)
- Secure API endpoints
- CORS protection
- Input validation & sanitization

---

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Chat
- `POST /api/chat/start` - Start new chat session
- `POST /api/chat/message` - Send message & get AI response
- `POST /api/chat/voice` - Send voice message
- `GET /api/chat/:chatId` - Get chat history

### Farmers
- `GET /api/farmers/profile/:id` - Get farmer profile
- `POST /api/farmers/:id/report-problem` - Report problem
- `GET /api/farmers/:id/problems` - Get farmer problems

### Officers
- `GET /api/officers/problems` - Get all problems
- `PUT /api/officers/assign-problem/:id/:officerId` - Assign problem
- `POST /api/officers/problem/:id/solution` - Provide solution
- `GET /api/officers/funds` - View fund requests
- `PUT /api/officers/fund/:id/status` - Approve/Reject funds

### Funds
- `POST /api/funds` - Create fund request
- `GET /api/funds` - Get all fund requests
- `PUT /api/funds/:id/status` - Update fund status

---

## 📊 Database Models

### User Schema
```javascript
{
  name, email, password, role,
  phone, location, landArea,
  cropType[], profilePic,
  verified, createdAt
}
```

### Chat Schema
```javascript
{
  userId, userRole, topic,
  messages[], status,
  createdAt, updatedAt
}
```

### Problem Schema
```javascript
{
  farmerId, title, description,
  cropType, severity, images[],
  status, assignedOfficer,
  solutions[], createdAt, resolvedAt
}
```

### Fund Schema
```javascript
{
  farmerId, officerId, amount,
  purpose, status, reason,
  documentProof[], disbursedDate,
  createdAt, updatedAt
}
```

---

## 🔄 Real-Time Features with Socket.io

- Instant chat messages
- Live problem notifications
- Real-time fund status updates
- Officer availability status
- Live dashboard updates

---

## 📱 Responsive Design

- Mobile-first approach
- Fully responsive UI
- Optimized for tablets & desktops
- Progressive Web App ready

---

## 🚀 Deployment

### Docker Deployment
```bash
docker-compose up -d
```

### Cloud Platforms
- AWS (EC2, RDS)
- Google Cloud Platform
- Azure
- Heroku
- DigitalOcean

See `docs/DEPLOYMENT.md` for detailed instructions.

---

## 🧪 Testing

```bash
# Backend tests
cd server
npm run test

# Frontend tests
cd client
npm run test
```

---

## 📖 Documentation

- [API Documentation](./docs/API_DOCUMENTATION.md)
- [Setup Guide](./docs/SETUP_GUIDE.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [Contributing Guidelines](./CONTRIBUTING.md)

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Support

For support, email support@cropcare.com or create an issue in the repository.

---

## 🎓 Project Details

**Team**: Agricultural Technology Solutions  
**Duration**: Full Stack Development Project  
**Technologies**: MERN Stack + AI Integration  
**Status**: Active Development  

---

**Made with ❤️ for the agricultural community**
