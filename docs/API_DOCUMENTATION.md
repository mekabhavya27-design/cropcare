# CropCare API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require JWT token in header:
```
Authorization: Bearer {token}
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Request:
```json
{
  "name": "John Farmer",
  "email": "john@example.com",
  "password": "password123",
  "role": "farmer",
  "phone": "9876543210",
  "location": "Punjab",
  "state": "Punjab",
  "district": "Ludhiana",
  "landArea": 5,
  "cropType": ["Wheat", "Rice"]
}
```

Response:
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGc...",
  "user": {
    "id": "user_id",
    "name": "John Farmer",
    "email": "john@example.com",
    "role": "farmer"
  }
}
```

### Login
**POST** `/auth/login`

Request:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {
    "id": "user_id",
    "name": "John Farmer",
    "email": "john@example.com",
    "role": "farmer"
  }
}
```

### Get Current User
**GET** `/auth/me`

Response:
```json
{
  "success": true,
  "userId": "user_id"
}
```

---

## Chat Endpoints

### Start Chat Session
**POST** `/chat/start`

Request:
```json
{
  "userId": "user_id",
  "userRole": "farmer",
  "topic": "farming"
}
```

Response:
```json
{
  "success": true,
  "message": "Chat started",
  "chat": {
    "_id": "chat_id",
    "userId": "user_id",
    "messages": [],
    "status": "active"
  }
}
```

### Send Message
**POST** `/chat/message`

Request:
```json
{
  "chatId": "chat_id",
  "message": "How to prevent crop diseases?",
  "userRole": "farmer"
}
```

Response:
```json
{
  "success": true,
  "message": "AI response here...",
  "chat": {
    "_id": "chat_id",
    "messages": [
      {
        "sender": "user",
        "text": "How to prevent crop diseases?",
        "timestamp": "2024-01-10T10:30:00Z"
      },
      {
        "sender": "ai",
        "text": "AI response...",
        "timestamp": "2024-01-10T10:30:05Z"
      }
    ]
  }
}
```

### Get Chat History
**GET** `/chat/:chatId`

Response:
```json
{
  "success": true,
  "chat": {
    "_id": "chat_id",
    "messages": [],
    "status": "active"
  }
}
```

---

## Farmer Endpoints

### Get Farmer Profile
**GET** `/farmers/profile/:farmerId`

Response:
```json
{
  "success": true,
  "farmer": {
    "_id": "farmer_id",
    "name": "John Farmer",
    "email": "john@example.com",
    "phone": "9876543210",
    "location": "Punjab",
    "landArea": 5,
    "cropType": ["Wheat", "Rice"]
  }
}
```

### Report Problem
**POST** `/farmers/:farmerId/report-problem`

Request:
```json
{
  "title": "Crop Wilting",
  "description": "Leaves are turning yellow and wilting",
  "cropType": "Wheat",
  "severity": "high",
  "symptoms": ["yellow leaves", "wilting"],
  "images": ["image_url1", "image_url2"]
}
```

Response:
```json
{
  "success": true,
  "message": "Problem reported successfully",
  "problem": {
    "_id": "problem_id",
    "farmerId": "farmer_id",
    "title": "Crop Wilting",
    "status": "reported",
    "severity": "high"
  }
}
```

### Get Farmer Problems
**GET** `/farmers/:farmerId/problems`

Response:
```json
{
  "success": true,
  "problems": [
    {
      "_id": "problem_id",
      "title": "Crop Wilting",
      "description": "Leaves are turning yellow",
      "status": "assigned",
      "severity": "high",
      "assignedOfficer": {
        "_id": "officer_id",
        "name": "Officer Name",
        "email": "officer@example.com"
      }
    }
  ],
  "count": 1
}
```

### Request Fund
**POST** `/farmers/:farmerId/request-fund`

Request:
```json
{
  "officerId": "officer_id",
  "amount": 50000,
  "purpose": "seeds",
  "description": "Need seeds for next season",
  "documentProof": ["doc_url1", "doc_url2"]
}
```

Response:
```json
{
  "success": true,
  "message": "Fund request submitted",
  "fund": {
    "_id": "fund_id",
    "farmerId": "farmer_id",
    "amount": 50000,
    "status": "pending"
  }
}
```

### Get Farmer Stats
**GET** `/farmers/:farmerId/stats`

Response:
```json
{
  "success": true,
  "stats": {
    "totalProblems": 5,
    "resolvedProblems": 3,
    "pendingProblems": 2,
    "totalFunds": 2,
    "approvedFunds": 1,
    "pendingFunds": 1,
    "totalChats": 10
  }
}
```

---

## Officer Endpoints

### Get All Problems
**GET** `/officers/problems?status=reported&severity=high`

Response:
```json
{
  "success": true,
  "problems": [
    {
      "_id": "problem_id",
      "title": "Crop Wilting",
      "farmerId": { "name": "John Farmer", "phone": "9876543210" },
      "severity": "high",
      "status": "reported"
    }
  ],
  "count": 1
}
```

### Assign Problem
**PUT** `/officers/assign-problem/:problemId/:officerId`

Response:
```json
{
  "success": true,
  "message": "Problem assigned",
  "problem": {
    "_id": "problem_id",
    "status": "assigned",
    "assignedOfficer": {
      "_id": "officer_id",
      "name": "Officer Name"
    }
  }
}
```

### Add Solution
**POST** `/officers/problem/:problemId/solution`

Request:
```json
{
  "officerId": "officer_id",
  "solution": "Apply fungicide XYZ",
  "recommendation": "Spray twice weekly",
  "pesticide": "Fungicide-XYZ",
  "dosage": "10ml per liter",
  "application": "Spray on leaves"
}
```

Response:
```json
{
  "success": true,
  "message": "Solution added",
  "problem": {
    "_id": "problem_id",
    "status": "resolved",
    "solutions": [
      {
        "officerId": "officer_id",
        "solution": "Apply fungicide XYZ"
      }
    ]
  }
}
```

### Get All Funds
**GET** `/officers/funds?status=pending`

Response:
```json
{
  "success": true,
  "funds": [
    {
      "_id": "fund_id",
      "farmerId": { "name": "John Farmer" },
      "amount": 50000,
      "purpose": "seeds",
      "status": "pending"
    }
  ],
  "count": 1
}
```

### Approve/Reject Fund
**PUT** `/officers/fund/:fundId/status`

Request:
```json
{
  "status": "approved",
  "rejectionReason": "Optional reason if rejected"
}
```

Response:
```json
{
  "success": true,
  "message": "Fund approved",
  "fund": {
    "_id": "fund_id",
    "status": "approved",
    "approvalDate": "2024-01-10T10:30:00Z"
  }
}
```

---

## Problem Endpoints

### Create Problem
**POST** `/problems`

Request:
```json
{
  "farmerId": "farmer_id",
  "title": "Problem Title",
  "description": "Problem description",
  "cropType": "Wheat",
  "severity": "high",
  "symptoms": ["symptom1", "symptom2"],
  "images": ["image_url"]
}
```

### Get All Problems
**GET** `/problems?status=reported&severity=high`

### Get Problem Details
**GET** `/problems/:id`

### Update Problem Status
**PUT** `/problems/:id/status`

Request:
```json
{
  "status": "resolved"
}
```

### Add Comment
**POST** `/problems/:id/comment`

Request:
```json
{
  "userId": "user_id",
  "userName": "User Name",
  "comment": "Your comment here"
}
```

---

## Fund Endpoints

### Create Fund Request
**POST** `/funds`

Request:
```json
{
  "farmerId": "farmer_id",
  "officerId": "officer_id",
  "amount": 50000,
  "purpose": "seeds",
  "description": "Fund description",
  "documentProof": ["doc_url"]
}
```

### Get All Funds
**GET** `/funds?status=pending`

### Update Fund Status
**PUT** `/funds/:id/status`

Request:
```json
{
  "status": "approved",
  "reason": "Optional reason"
}
```

### Get Fund Statistics
**GET** `/funds/stats/overview`

Response:
```json
{
  "success": true,
  "stats": {
    "totalFunds": 10,
    "approvedFunds": 6,
    "disbursedFunds": 4,
    "pendingFunds": 2,
    "totalAmountAllocated": 500000
  }
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

Common HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Server Error

---

## WebSocket Events

### Connect
```javascript
socket.emit('join_farmer', farmerId);
socket.emit('join_officer', officerId);
```

### Send Message
```javascript
socket.emit('send_message', {
  roomId: 'room_id',
  message: 'Your message',
  sender: 'user_id'
});
```

### Receive Message
```javascript
socket.on('receive_message', (data) => {
  console.log('New message:', data);
});
```

### Farm Problem Notification
```javascript
socket.on('new_problem', (problemData) => {
  console.log('New problem reported:', problemData);
});
```

### Fund Update
```javascript
socket.on('fund_status_changed', (fundData) => {
  console.log('Fund status updated:', fundData);
});
```
