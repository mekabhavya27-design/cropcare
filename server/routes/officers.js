const express = require('express');
const router = express.Router();
const Problem = require('../models/Problem');
const Fund = require('../models/Fund');
const User = require('../models/User');

// Get all problems
router.get('/problems', async (req, res) => {
  try {
    const { status, severity, sortBy } = req.query;
    let query = {};

    if (status) query.status = status;
    if (severity) query.severity = severity;

    const problems = await Problem.find(query)
      .populate('farmerId', 'name email phone location')
      .populate('assignedOfficer', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, problems, count: problems.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get problems by status
router.get('/problems/status/:status', async (req, res) => {
  try {
    const problems = await Problem.find({ status: req.params.status })
      .populate('farmerId', 'name email phone')
      .populate('assignedOfficer', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, problems, count: problems.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get high severity problems
router.get('/problems/critical', async (req, res) => {
  try {
    const problems = await Problem.find({ severity: { $in: ['high', 'critical'] } })
      .populate('farmerId', 'name email phone')
      .sort({ createdAt: -1 })
      .limit(20);

    res.status(200).json({ success: true, problems, count: problems.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Assign problem to officer
router.put('/assign-problem/:problemId/:officerId', async (req, res) => {
  try {
    const officer = await User.findById(req.params.officerId);
    if (!officer) return res.status(404).json({ success: false, error: 'Officer not found' });

    const problem = await Problem.findByIdAndUpdate(
      req.params.problemId,
      { 
        assignedOfficer: req.params.officerId, 
        status: 'assigned' 
      },
      { new: true }
    ).populate('assignedOfficer', 'name email');

    res.status(200).json({ success: true, message: 'Problem assigned', problem });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Add solution to problem
router.post('/problem/:problemId/solution', async (req, res) => {
  try {
    const { officerId, solution, recommendation, pesticide, dosage, application } = req.body;

    if (!officerId || !solution) {
      return res.status(400).json({ 
        success: false, 
        error: 'Officer ID and solution are required' 
      });
    }

    const officer = await User.findById(officerId);
    if (!officer) return res.status(404).json({ success: false, error: 'Officer not found' });

    const problem = await Problem.findByIdAndUpdate(
      req.params.problemId,
      {
        $push: {
          solutions: { 
            officerId, 
            officerName: officer.name,
            solution, 
            recommendation, 
            pesticide, 
            dosage, 
            application 
          }
        },
        status: 'resolved',
        resolvedAt: new Date()
      },
      { new: true }
    ).populate('solutions.officerId', 'name email');

    res.status(200).json({ success: true, message: 'Solution added', problem });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get officer profile
router.get('/profile/:officerId', async (req, res) => {
  try {
    const officer = await User.findById(req.params.officerId);
    if (!officer) return res.status(404).json({ success: false, error: 'Officer not found' });

    const assignedProblems = await Problem.countDocuments({ assignedOfficer: req.params.officerId });
    const resolvedProblems = await Problem.countDocuments({ 
      assignedOfficer: req.params.officerId,
      status: 'resolved'
    });

    res.status(200).json({ 
      success: true, 
      officer,
      stats: { assignedProblems, resolvedProblems }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get all funds
router.get('/funds', async (req, res) => {
  try {
    const { status } = req.query;
    let query = {};
    if (status) query.status = status;

    const funds = await Fund.find(query)
      .populate('farmerId', 'name email phone')
      .populate('officerId', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, funds, count: funds.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Approve/Reject fund
router.put('/fund/:fundId/status', async (req, res) => {
  try {
    const { status, rejectionReason } = req.body;

    if (!status) {
      return res.status(400).json({ 
        success: false, 
        error: 'Status is required' 
      });
    }

    const updateData = {
      status,
      approvalDate: status === 'approved' ? new Date() : null,
      rejectionReason: status === 'rejected' ? rejectionReason : null
    };

    const fund = await Fund.findByIdAndUpdate(
      req.params.fundId,
      updateData,
      { new: true }
    ).populate('farmerId', 'name email').populate('officerId', 'name email');

    res.status(200).json({ success: true, message: `Fund ${status}`, fund });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Disburse fund
router.put('/fund/:fundId/disburse', async (req, res) => {
  try {
    const { disbursementProof } = req.body;

    const fund = await Fund.findByIdAndUpdate(
      req.params.fundId,
      { 
        status: 'disbursed', 
        disbursedDate: new Date(),
        disbursementProof
      },
      { new: true }
    );

    res.status(200).json({ success: true, message: 'Fund disbursed', fund });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get officer dashboard statistics
router.get('/stats/:officerId', async (req, res) => {
  try {
    const assignedProblems = await Problem.countDocuments({ 
      assignedOfficer: req.params.officerId 
    });
    const resolvedProblems = await Problem.countDocuments({ 
      assignedOfficer: req.params.officerId,
      status: 'resolved'
    });
    const pendingFunds = await Fund.countDocuments({ 
      officerId: req.params.officerId,
      status: 'pending'
    });
    const approvedFunds = await Fund.countDocuments({ 
      officerId: req.params.officerId,
      status: 'approved'
    });
    const totalFundsAllocated = await Fund.aggregate([
      { $match: { officerId: require('mongoose').Types.ObjectId(req.params.officerId), status: 'approved' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const stats = {
      assignedProblems,
      resolvedProblems,
      pendingProblems: assignedProblems - resolvedProblems,
      pendingFunds,
      approvedFunds,
      totalFundsAllocated: totalFundsAllocated[0]?.total || 0
    };

    res.status(200).json({ success: true, stats });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;