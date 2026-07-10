const express = require('express');
const router = express.Router();
const Fund = require('../models/Fund');

// Create fund request
router.post('/', async (req, res) => {
  try {
    const { farmerId, officerId, amount, purpose, description, documentProof } = req.body;

    if (!farmerId || !officerId || !amount || !purpose) {
      return res.status(400).json({ 
        success: false, 
        error: 'FarmerId, officerId, amount, and purpose are required' 
      });
    }

    const fund = new Fund({
      farmerId,
      officerId,
      amount,
      purpose,
      description,
      documentProof: documentProof || [],
      status: 'pending'
    });

    await fund.save();
    res.status(201).json({ success: true, message: 'Fund request created', fund });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get all funds
router.get('/', async (req, res) => {
  try {
    const { status, purpose } = req.query;
    let query = {};

    if (status) query.status = status;
    if (purpose) query.purpose = purpose;

    const funds = await Fund.find(query)
      .populate('farmerId', 'name email phone location')
      .populate('officerId', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, funds, count: funds.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get fund by ID
router.get('/:id', async (req, res) => {
  try {
    const fund = await Fund.findById(req.params.id)
      .populate('farmerId', 'name email phone location')
      .populate('officerId', 'name email');

    if (!fund) return res.status(404).json({ success: false, error: 'Fund not found' });

    res.status(200).json({ success: true, fund });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update fund status
router.put('/:id/status', async (req, res) => {
  try {
    const { status, reason } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, error: 'Status is required' });
    }

    const updateData = { status };

    if (status === 'approved') {
      updateData.approvalDate = new Date();
    } else if (status === 'rejected') {
      updateData.rejectionReason = reason;
    } else if (status === 'disbursed') {
      updateData.disbursedDate = new Date();
    }

    const fund = await Fund.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({ success: true, message: `Fund ${status}`, fund });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get fund statistics
router.get('/stats/overview', async (req, res) => {
  try {
    const totalFunds = await Fund.countDocuments();
    const approvedFunds = await Fund.countDocuments({ status: 'approved' });
    const disbursedFunds = await Fund.countDocuments({ status: 'disbursed' });
    const pendingFunds = await Fund.countDocuments({ status: 'pending' });

    const totalAmount = await Fund.aggregate([
      { $match: { status: 'approved' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const stats = {
      totalFunds,
      approvedFunds,
      disbursedFunds,
      pendingFunds,
      totalAmountAllocated: totalAmount[0]?.total || 0
    };

    res.status(200).json({ success: true, stats });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;