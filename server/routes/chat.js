const express = require('express');
const router = express.Router();
const Chat = require('../models/Chat');
const User = require('../models/User');
const { Configuration, OpenAIApi } = require('openai');

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
const openai = new OpenAIApi(configuration);

// Create or get chat
router.post('/start', async (req, res) => {
  try {
    const { userId, userRole, topic } = req.body;

    if (!userId || !userRole) {
      return res.status(400).json({ success: false, error: 'UserId and userRole are required' });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });

    let chat = await Chat.findOne({ userId, userRole, status: 'active' });
    if (!chat) {
      chat = new Chat({
        userId,
        userName: user.name,
        userRole,
        topic: topic || 'general',
        messages: []
      });
      await chat.save();
    }

    res.status(201).json({ success: true, message: 'Chat started', chat });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Send message and get AI response
router.post('/message', async (req, res) => {
  try {
    const { chatId, message, userRole } = req.body;

    if (!chatId || !message) {
      return res.status(400).json({ success: false, error: 'ChatId and message are required' });
    }

    let chat = await Chat.findById(chatId);
    if (!chat) return res.status(404).json({ success: false, error: 'Chat not found' });

    // Add user message
    chat.messages.push({
      sender: 'user',
      text: message,
      type: 'text'
    });

    // Get AI response based on role
    let systemPrompt = '';
    if (userRole === 'farmer') {
      systemPrompt = `You are an expert agricultural advisor with deep knowledge in:
        - Plant diseases and pest management
        - Crop rotation and soil health
        - Sustainable farming practices
        - Irrigation and water management
        - Fertilizers and nutrients
        - Weather patterns and seasonal farming
        Provide practical, actionable advice for Indian farmers. Keep responses concise and specific.`;
    } else if (userRole === 'beginner') {
      systemPrompt = `You are a friendly agricultural educator teaching beginners about farming:
        - Explain concepts in simple terms
        - Recommend crops for different seasons
        - Provide step-by-step guidance
        - Share safety precautions
        - Suggest beginner-friendly crops
        Make learning engaging and encouraging.`;
    } else {
      systemPrompt = 'You are a knowledgeable agricultural assistant. Provide helpful farming advice.';
    }

    const response = await openai.createChatCompletion({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message }
      ],
      temperature: 0.7,
      max_tokens: 500
    });

    const aiMessage = response.data.choices[0].message.content;

    chat.messages.push({
      sender: 'ai',
      text: aiMessage,
      type: 'text'
    });

    await chat.save();

    res.status(200).json({
      success: true,
      message: aiMessage,
      chat
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get chat history
router.get('/:chatId', async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.chatId).populate('userId', 'name email');
    if (!chat) return res.status(404).json({ success: false, error: 'Chat not found' });

    res.status(200).json({ success: true, chat });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get all chats for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const chats = await Chat.find({ userId: req.params.userId })
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json({ success: true, chats });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Close chat
router.put('/:chatId/close', async (req, res) => {
  try {
    const chat = await Chat.findByIdAndUpdate(
      req.params.chatId,
      { status: 'resolved' },
      { new: true }
    );
    res.status(200).json({ success: true, message: 'Chat closed', chat });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
