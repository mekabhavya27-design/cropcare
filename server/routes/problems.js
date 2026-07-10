const express = require('express');
const router = express.Router();
const Problem = require('../models/Problem');

// Create problem
router.post('/', async (req, res) => {
  try {
    const { farmerId, title, description, cropType, severity, symptoms, images } = req.body;

    if (!farmerId || !title || !description || !cropType) {
      return res.status(400).json({ 
        success: false, 
        error: 'FarmerId, title, description, and cropType are required' 
      });
    }

    const problem = new Problem({
      farmerId,
      title,
      description,
      cropType,
      severity: severity || 'medium',
      symptoms: symptoms || [],
      images: images || []
    });

    await problem.save();
    res.status(201).json({ success: true, message: 'Problem created', problem });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get all problems
router.get('/', async (req, res) => {
  try {
    const { status, severity, cropType } = req.query;
    let query = {};

    if (status) query.status = status;
    if (severity) query.severity = severity;
    if (cropType) query.cropType = cropType;

    const problems = await Problem.find(query)
      .populate('farmerId', 'name email phone location')
      .populate('assignedOfficer', 'name email')
      .populate('solutions.officerId', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, problems, count: problems.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get problem by ID
router.get('/:id', async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id)
      .populate('farmerId', 'name email phone location state district')
      .populate('assignedOfficer', 'name email')
      .populate('solutions.officerId', 'name email')
      .populate('comments.userId', 'name email');

    if (!problem) return res.status(404).json({ success: false, error: 'Problem not found' });

    res.status(200).json({ success: true, problem });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update problem status
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, error: 'Status is required' });
    }

    const updateData = { status };
    if (status === 'resolved') {
      updateData.resolvedAt = new Date();
    }

    const problem = await Problem.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({ success: true, message: 'Problem status updated', problem });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Add comment to problem
router.post('/:id/comment', async (req, res) => {
  try {
    const { userId, userName, comment } = req.body;

    if (!userId || !comment) {
      return res.status(400).json({ 
        success: false, 
        error: 'UserId and comment are required' 
      });
    }

    const problem = await Problem.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          comments: { userId, userName, comment }
        }
      },
      { new: true }
    );

    res.status(200).json({ success: true, message: 'Comment added', problem });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Rate problem solution
router.put('/:id/rate', async (req, res) => {
  try {
    const { feedbackRating } = req.body;

    if (!feedbackRating) {
      return res.status(400).json({ success: false, error: 'Rating is required' });
    }

    const problem = await Problem.findByIdAndUpdate(
      req.params.id,
      { feedbackRating },
      { new: true }
    );

    res.status(200).json({ success: true, message: 'Rating submitted', problem });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;