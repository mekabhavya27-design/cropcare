const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const socketio = require('socket.io');
const http = require('http');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketio(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(morgan('combined'));
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Database Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/cropcare')
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => console.log('❌ Database Connection Error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/farmers', require('./routes/farmers'));
app.use('/api/officers', require('./routes/officers'));
app.use('/api/problems', require('./routes/problems'));
app.use('/api/funds', require('./routes/funds'));

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'CropCare Server is running' });
});

// Socket.io Connection
io.on('connection', (socket) => {
  console.log('🔌 New user connected:', socket.id);

  socket.on('join_farmer', (farmerId) => {
    socket.join(`farmer_${farmerId}`);
    console.log(`👨‍🌾 Farmer ${farmerId} joined`);
  });

  socket.on('join_officer', (officerId) => {
    socket.join(`officer_${officerId}`);
    console.log(`👨‍💼 Officer ${officerId} joined`);
  });

  socket.on('send_message', (data) => {
    io.to(data.roomId).emit('receive_message', data);
  });

  socket.on('farmer_problem', (data) => {
    io.emit('new_problem', data);
  });

  socket.on('fund_update', (data) => {
    io.emit('fund_status_changed', data);
  });

  socket.on('disconnect', () => {
    console.log('❌ User disconnected:', socket.id);
  });
});

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Something went wrong!',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`
🚀 CropCare Server running on port ${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV}`);
  console.log(`🌐 Client URL: ${process.env.CLIENT_URL}\n`);
});

module.exports = { app, io };
