# CropCare Frontend Client

## Setup Instructions

### Prerequisites
- Node.js v16+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm start
```

### Environment Variables

```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_SOCKET_URL=http://localhost:5000
```

### Available Scripts

- `npm start` - Run development server
- `npm run build` - Build for production
- `npm test` - Run tests

### Build for Production

```bash
npm run build
```

### Docker Build

```bash
docker build -t cropcare-client .
```
