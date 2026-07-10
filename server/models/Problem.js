const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
  farmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  farmerName: String,
  farmerPhone: String,
  title: {
    type: String,
    required: [true, 'Problem title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Problem description is required']
  },
  images: [String],
  cropType: {
    type: String,
    required: true
  },
  affectedArea: String,
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  symptoms: [String],
  status: {
    type: String,
    enum: ['reported', 'assigned', 'in_progress', 'resolved', 'closed'],
    default: 'reported'
  },
  assignedOfficer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  solutions: [
    {
      officerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      officerName: String,
      solution: String,
      recommendation: String,
      pesticide: String,
      dosage: String,
      application: String,
      timestamp: {
        type: Date,
        default: Date.now
      }
    }
  ],
  comments: [
    {
      userId: mongoose.Schema.Types.ObjectId,
      userName: String,
      comment: String,
      timestamp: { type: Date, default: Date.now }
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  },
  resolvedAt: Date,
  feedbackRating: { type: Number, min: 1, max: 5 }
}, { timestamps: true });

module.exports = mongoose.model('Problem', problemSchema);
