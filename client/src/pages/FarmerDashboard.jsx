import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import { logout } from '../redux/authSlice';
import { FaPhone, FaMapMarkerAlt, FaPlus, FaList, FaMoneyBillWave } from 'react-icons/fa';

function FarmerDashboard() {
  const { user } = useSelector(state => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('chat');
  const [problems, setProblems] = useState([]);
  const [stats, setStats] = useState({});
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [currentChat, setCurrentChat] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, problemsRes] = await Promise.all([
        api.get(`/farmers/${user.id}/stats`),
        api.get(`/farmers/${user.id}/problems`)
      ]);
      setStats(statsRes.data.stats);
      setProblems(problemsRes.data.problems);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const startChat = async () => {
    try {
      const res = await api.post('/chat/start', {
        userId: user.id,
        userRole: 'farmer',
        topic: 'farming'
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
        userRole: 'farmer'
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-green-600">🌾 Farmer Dashboard</h1>
            <p className="text-gray-600">Welcome, {user?.name}</p>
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
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 text-sm font-medium">Total Problems</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">{stats.totalProblems || 0}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 text-sm font-medium">Resolved</h3>
            <p className="text-3xl font-bold text-blue-600 mt-2">{stats.resolvedProblems || 0}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 text-sm font-medium">Fund Requests</h3>
            <p className="text-3xl font-bold text-yellow-600 mt-2">{stats.totalFunds || 0}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 text-sm font-medium">Approved Funds</h3>
            <p className="text-3xl font-bold text-purple-600 mt-2">{stats.approvedFunds || 0}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow">
          <div className="flex border-b">
            {[
              { id: 'chat', label: '💬 AI Chat', icon: <FaPhone /> },
              { id: 'problems', label: '🔴 Problems', icon: <FaList /> },
              { id: 'funds', label: '💰 Fund Requests', icon: <FaMoneyBillWave /> }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-4 px-6 font-medium transition ${
                  activeTab === tab.id
                    ? 'text-green-600 border-b-2 border-green-600'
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
                <button
                  onClick={startChat}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg mb-4"
                >
                  Start New Chat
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
                              ? 'bg-green-600 text-white'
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
                    placeholder="Ask about your crops, soil, or farming techniques..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                  <button
                    onClick={sendMessage}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
                  >
                    Send
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'problems' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Your Problems</h3>
                {problems.length === 0 ? (
                  <p className="text-gray-500">No problems reported yet.</p>
                ) : (
                  problems.map(problem => (
                    <div key={problem._id} className="border-l-4 border-red-500 bg-red-50 p-4 rounded">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold text-gray-900">{problem.title}</h4>
                          <p className="text-sm text-gray-600 mt-1">{problem.description}</p>
                          <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
                            problem.severity === 'high' ? 'bg-red-200 text-red-800' :
                            problem.severity === 'medium' ? 'bg-yellow-200 text-yellow-800' :
                            'bg-green-200 text-green-800'
                          }`}>
                            {problem.severity} severity
                          </span>
                        </div>
                        <span className={`px-3 py-1 rounded text-xs font-semibold ${
                          problem.status === 'resolved' ? 'bg-green-200 text-green-800' :
                          problem.status === 'assigned' ? 'bg-blue-200 text-blue-800' :
                          'bg-gray-200 text-gray-800'
                        }`}>
                          {problem.status}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'funds' && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Fund Requests</h3>
                <p className="text-gray-600">Your fund request history will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FarmerDashboard;