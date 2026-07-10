const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  userName: String,
  userRole: {
    type: String,
    enum: ['farmer', 'beginner'],
    required: true
  },
  messages: [
    {
      sender: {
        type: String,
        enum: ['user', 'ai'],
        required: true
      },
      text: String,
      audioUrl: String,
      timestamp: {
        type: Date,
        default: Date.now
      },
      type: {
        type: String,
        enum: ['text', 'voice'],
        default: 'text'
      },
      rating: {
        type: Number,
        min: 1,
        max: 5
      }
    }
  ],
  topic: {
    type: String,
    enum: ['plant_care', 'farming', 'soil', 'seasonal', 'precautions', 'general', 'pest_management', 'fertilizers'],
    default: 'general'
  },
  status: {
    type: String,
    enum: ['active', 'resolved', 'archived'],
    default: 'active'
  },
  summary: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model('Chat', chatSchema);
