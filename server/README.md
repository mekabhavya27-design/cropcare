# CropCare Backend Server

## Setup Instructions

### Prerequisites
- Node.js v16+
- MongoDB
- OpenAI API Key

### Installation

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your configuration
# - Add your OpenAI API key
# - Add MongoDB URI
# - Set JWT secret

# Start server
npm run dev
```

### Environment Variables

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/cropcare
JWT_SECRET=your_secret_key
OPENAI_API_KEY=sk-your-api-key
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

### API Endpoints

See main repository README for full API documentation.

### Running Tests

```bash
npm run test
```
