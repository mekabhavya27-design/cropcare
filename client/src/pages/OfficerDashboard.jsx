import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import { logout } from '../redux/authSlice';

function OfficerDashboard() {
  const { user } = useSelector(state => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('problems');
  const [problems, setProblems] = useState([]);
  const [funds, setFunds] = useState([]);
  const [stats, setStats] = useState({});
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [solution, setSolution] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchOfficerData();
  }, []);

  const fetchOfficerData = async () => {
    try {
      setLoading(true);
      const [problemsRes, fundsRes, statsRes] = await Promise.all([
        api.get('/officers/problems'),
        api.get('/officers/funds'),
        api.get(`/officers/stats/${user.id}`)
      ]);
      setProblems(problemsRes.data.problems);
      setFunds(fundsRes.data.funds);
      setStats(statsRes.data.stats);
    } catch (error) {
      toast.error('Failed to load officer data');
    } finally {
      setLoading(false);
    }
  };

  const assignProblem = async (problemId) => {
    try {
      await api.put(`/officers/assign-problem/${problemId}/${user.id}`);
      toast.success('Problem assigned to you');
      fetchOfficerData();
    } catch (error) {
      toast.error('Failed to assign problem');
    }
  };

  const submitSolution = async () => {
    if (!solution.trim()) {
      toast.error('Please enter a solution');
      return;
    }
    try {
      await api.post(`/officers/problem/${selectedProblem._id}/solution`, {
        officerId: user.id,
        solution
      });
      toast.success('Solution submitted successfully');
      setSolution('');
      setSelectedProblem(null);
      fetchOfficerData();
    } catch (error) {
      toast.error('Failed to submit solution');
    }
  };

  const approveFund = async (fundId) => {
    try {
      await api.put(`/officers/fund/${fundId}/status`, { status: 'approved' });
      toast.success('Fund approved');
      fetchOfficerData();
    } catch (error) {
      toast.error('Failed to approve fund');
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
            <h1 className="text-3xl font-bold text-blue-600">👨‍💼 Officer Dashboard</h1>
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
            <h3 className="text-gray-600 text-sm font-medium">Assigned Problems</h3>
            <p className="text-3xl font-bold text-blue-600 mt-2">{stats.assignedProblems || 0}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 text-sm font-medium">Resolved</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">{stats.resolvedProblems || 0}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 text-sm font-medium">Pending Funds</h3>
            <p className="text-3xl font-bold text-yellow-600 mt-2">{stats.pendingFunds || 0}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 text-sm font-medium">Total Funds Allocated</h3>
            <p className="text-3xl font-bold text-purple-600 mt-2">₹{stats.totalFundsAllocated || 0}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow">
          <div className="flex border-b">
            {[
              { id: 'problems', label: '🔴 Farmer Problems' },
              { id: 'funds', label: '💰 Fund Requests' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-4 px-6 font-medium transition ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === 'problems' && (
              <div className="space-y-4">
                {problems.length === 0 ? (
                  <p className="text-gray-500">No problems to display.</p>
                ) : (
                  problems.map(problem => (
                    <div key={problem._id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-900">{problem.title}</h4>
                          <p className="text-sm text-gray-600">From: {problem.farmerId?.name}</p>
                        </div>
                        <div className="flex gap-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            problem.severity === 'high' ? 'bg-red-200 text-red-800' :
                            'bg-yellow-200 text-yellow-800'
                          }`}>
                            {problem.severity}
                          </span>
                          <span className={`px-3 py-1 rounded text-xs font-semibold ${
                            problem.status === 'resolved' ? 'bg-green-200 text-green-800' :
                            'bg-gray-200 text-gray-800'
                          }`}>
                            {problem.status}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 mb-4">{problem.description}</p>
                      <div className="flex gap-2">
                        {problem.status === 'reported' && (
                          <button
                            onClick={() => assignProblem(problem._id)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
                          >
                            Assign to Me
                          </button>
                        )}
                        <button
                          onClick={() => setSelectedProblem(problem)}
                          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm"
                        >
                          Add Solution
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'funds' && (
              <div className="space-y-4">
                {funds.length === 0 ? (
                  <p className="text-gray-500">No fund requests to display.</p>
                ) : (
                  funds.map(fund => (
                    <div key={fund._id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-900">₹{fund.amount}</h4>
                          <p className="text-sm text-gray-600">Farmer: {fund.farmerId?.name}</p>
                          <p className="text-sm text-gray-600">Purpose: {fund.purpose}</p>
                        </div>
                        <span className={`px-3 py-1 rounded text-xs font-semibold ${
                          fund.status === 'approved' ? 'bg-green-200 text-green-800' :
                          fund.status === 'rejected' ? 'bg-red-200 text-red-800' :
                          'bg-yellow-200 text-yellow-800'
                        }`}>
                          {fund.status}
                        </span>
                      </div>
                      {fund.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => approveFund(fund._id)}
                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm flex-1"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => api.put(`/officers/fund/${fund._id}/status`, { status: 'rejected' })}
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded text-sm flex-1"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Solution Modal */}
      {selectedProblem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold mb-4">Provide Solution</h3>
            <p className="text-sm text-gray-600 mb-4">{selectedProblem.title}</p>
            <textarea
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              placeholder="Provide your solution and recommendations..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 h-32 focus:ring-2 focus:ring-green-500"
            />
            <div className="flex gap-2">
              <button
                onClick={submitSolution}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
              >
                Submit
              </button>
              <button
                onClick={() => setSelectedProblem(null)}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OfficerDashboard;