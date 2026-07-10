import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import { logout } from '../redux/authSlice';

function BeginnerDashboard() {
  const { user } = useSelector(state => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('chat');
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [currentChat, setCurrentChat] = useState(null);
  const [loading, setLoading] = useState(false);
  const [seasonalTips, setSeasonalTips] = useState([]);

  const startChat = async () => {
    try {
      const res = await api.post('/chat/start', {
        userId: user.id,
        userRole: 'beginner',
        topic: 'seasonal'
      });
      setCurrentChat(res.data.chat);
      setChatHistory(res.data.chat.messages);
    } catch (error) {
      toast.error('Failed to start chat');
    }
  };

  const sendMessage = async () => {
    if (!chatMessage.trim() || !currentChat) return;

    try {
      const res = await api.post('/chat/message', {
        chatId: currentChat._id,
        message: chatMessage,
        userRole: 'beginner'
      });
      setChatHistory(res.data.chat.messages);
      setChatMessage('');
    } catch (error) {
      toast.error('Failed to send message');
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const seasonalData = [
    { season: 'Summer', crops: ['Maize', 'Sorghum', 'Rice'], tips: 'Water regularly, use mulch to retain moisture' },
    { season: 'Winter', crops: ['Wheat', 'Mustard', 'Chickpea'], tips: 'Good irrigation, protect from frost' },
    { season: 'Monsoon', crops: ['Cotton', 'Sugarcane', 'Pulses'], tips: 'Good drainage, control pests' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-purple-600">📚 Beginner Dashboard</h1>
            <p className="text-gray-600">Welcome, {user?.name}. Learn agriculture with AI!</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="bg-white rounded-lg shadow">
          <div className="flex border-b">
            {[
              { id: 'chat', label: '💬 Learn with AI' },
              { id: 'seasonal', label: '🌱 Seasonal Guide' },
              { id: 'tips', label: '💡 Tips & Tricks' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-4 px-6 font-medium transition ${
                  activeTab === tab.id
                    ? 'text-purple-600 border-b-2 border-purple-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === 'chat' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">🤖 AI Agricultural Assistant</h3>
                <p className="text-gray-600 mb-4">Ask me anything about farming, crops, seasons, and best practices!</p>
                
                <button
                  onClick={startChat}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg mb-4"
                >
                  Start Learning Chat
                </button>

                {currentChat && (
                  <div className="border rounded-lg p-4 h-96 overflow-y-auto mb-4 bg-gray-50">
                    {chatHistory.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`mb-4 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}
                      >
                        <div
                          className={`inline-block max-w-xs px-4 py-2 rounded-lg ${
                            msg.sender === 'user'
                              ? 'bg-purple-600 text-white'
                              : 'bg-gray-300 text-gray-900'
                          }`}
                        >
                          {msg.text}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="What do you want to learn about farming?"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  />
                  <button
                    onClick={sendMessage}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg"
                  >
                    Ask
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'seasonal' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold">🌍 Seasonal Crop Guide</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {seasonalData.map((season, idx) => (
                    <div key={idx} className="border rounded-lg p-4 bg-gradient-to-br from-green-50 to-green-100">
                      <h4 className="font-semibold text-lg text-green-800 mb-3">{season.season}</h4>
                      <div className="mb-4">
                        <p className="text-sm font-medium text-gray-700 mb-2">Best Crops:</p>
                        <div className="flex flex-wrap gap-2">
                          {season.crops.map((crop, idx) => (
                            <span key={idx} className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm">
                              {crop}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-700"><strong>Tips:</strong> {season.tips}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'tips' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">💡 Helpful Tips for Beginners</h3>
                {[
                  { title: 'Soil Preparation', content: 'Always prepare soil properly before planting. Add organic matter and ensure good drainage.' },
                  { title: 'Watering Schedule', content: 'Water early morning or evening. Avoid waterlogging and maintain proper moisture levels.' },
                  { title: 'Pest Management', content: 'Monitor plants regularly for pests. Use organic solutions when possible.' },
                  { title: 'Crop Rotation', content: 'Rotate crops yearly to maintain soil health and reduce pest buildup.' }
                ].map((tip, idx) => (
                  <div key={idx} className="border-l-4 border-purple-500 bg-purple-50 p-4 rounded">
                    <h4 className="font-semibold text-gray-900 mb-2">{tip.title}</h4>
                    <p className="text-gray-700">{tip.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BeginnerDashboard;