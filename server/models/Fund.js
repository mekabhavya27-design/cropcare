const mongoose = require('mongoose');

const fundSchema = new mongoose.Schema({
  farmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  farmerName: String,
  farmerPhone: String,
  officerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  officerName: String,
  amount: {
    type: Number,
    required: [true, 'Fund amount is required'],
    min: [0, 'Amount cannot be negative']
  },
  purpose: {
    type: String,
    enum: ['seeds', 'fertilizers', 'equipment', 'pest_control', 'irrigation', 'emergency', 'other'],
    required: true
  },
  description: String,
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'disbursed', 'completed'],
    default: 'pending'
  },
  approvalDate: Date,
  rejectionReason: String,
  documentProof: [String],
  disbursedDate: Date,
  disbursementProof: String,
  estimatedCropYield: String,
  expectedBenefit: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model('Fund', fundSchema);
