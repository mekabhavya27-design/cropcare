const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Problem = require('../models/Problem');
const Fund = require('../models/Fund');
const Chat = require('../models/Chat');

// Get farmer profile
router.get('/profile/:farmerId', async (req, res) => {
  try {
    const farmer = await User.findById(req.params.farmerId);
    if (!farmer) return res.status(404).json({ success: false, error: 'Farmer not found' });
    
    res.status(200).json({ success: true, farmer });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get farmer problems
router.get('/:farmerId/problems', async (req, res) => {
  try {
    const problems = await Problem.find({ farmerId: req.params.farmerId })
      .populate('assignedOfficer', 'name email phone')
      .sort({ createdAt: -1 });
    
    res.status(200).json({ success: true, problems, count: problems.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get farmer chats
router.get('/:farmerId/chats', async (req, res) => {
  try {
    const chats = await Chat.find({ userId: req.params.farmerId })
      .sort({ createdAt: -1 });
    
    res.status(200).json({ success: true, chats, count: chats.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Report a problem
router.post('/:farmerId/report-problem', async (req, res) => {
  try {
    const { title, description, cropType, severity, symptoms, images } = req.body;

    if (!title || !description || !cropType) {
      return res.status(400).json({ 
        success: false, 
        error: 'Title, description, and crop type are required' 
      });
    }

    const farmer = await User.findById(req.params.farmerId);
    if (!farmer) return res.status(404).json({ success: false, error: 'Farmer not found' });

    const problem = new Problem({
      farmerId: req.params.farmerId,
      farmerName: farmer.name,
      farmerPhone: farmer.phone,
      title,
      description,
      cropType,
      severity: severity || 'medium',
      symptoms: symptoms || [],
      images: images || []
    });

    await problem.save();
    res.status(201).json({ success: true, message: 'Problem reported successfully', problem });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get farmer funds
router.get('/:farmerId/funds', async (req, res) => {
  try {
    const funds = await Fund.find({ farmerId: req.params.farmerId })
      .populate('officerId', 'name email')
      .sort({ createdAt: -1 });
    
    res.status(200).json({ success: true, funds, count: funds.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Request fund
router.post('/:farmerId/request-fund', async (req, res) => {
  try {
    const { officerId, amount, purpose, description, documentProof } = req.body;

    if (!officerId || !amount || !purpose) {
      return res.status(400).json({ 
        success: false, 
        error: 'Officer ID, amount, and purpose are required' 
      });
    }

    const farmer = await User.findById(req.params.farmerId);
    if (!farmer) return res.status(404).json({ success: false, error: 'Farmer not found' });

    const officer = await User.findById(officerId);
    if (!officer) return res.status(404).json({ success: false, error: 'Officer not found' });

    const fund = new Fund({
      farmerId: req.params.farmerId,
      farmerName: farmer.name,
      farmerPhone: farmer.phone,
      officerId,
      officerName: officer.name,
      amount,
      purpose,
      description,
      documentProof: documentProof || [],
      status: 'pending'
    });

    await fund.save();
    res.status(201).json({ success: true, message: 'Fund request submitted', fund });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update farmer profile
router.put('/:farmerId/profile', async (req, res) => {
  try {
    const { name, phone, location, state, district, landArea, cropType, profilePic, bio } = req.body;
    
    const farmer = await User.findByIdAndUpdate(
      req.params.farmerId,
      { name, phone, location, state, district, landArea, cropType, profilePic, bio },
      { new: true, runValidators: true }
    );

    res.status(200).json({ success: true, message: 'Profile updated', farmer });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get dashboard statistics
router.get('/:farmerId/stats', async (req, res) => {
  try {
    const totalProblems = await Problem.countDocuments({ farmerId: req.params.farmerId });
    const resolvedProblems = await Problem.countDocuments({ 
      farmerId: req.params.farmerId, 
      status: 'resolved' 
    });
    const totalFunds = await Fund.countDocuments({ farmerId: req.params.farmerId });
    const approvedFunds = await Fund.countDocuments({ 
      farmerId: req.params.farmerId, 
      status: 'approved' 
    });
    const totalChats = await Chat.countDocuments({ userId: req.params.farmerId });

    const stats = {
      totalProblems,
      resolvedProblems,
      pendingProblems: totalProblems - resolvedProblems,
      totalFunds,
      approvedFunds,
      pendingFunds: totalFunds - approvedFunds,
      totalChats
    };

    res.status(200).json({ success: true, stats });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;