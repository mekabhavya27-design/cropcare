import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Toaster } from 'react-hot-toast';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import FarmerDashboard from './pages/FarmerDashboard';
import OfficerDashboard from './pages/OfficerDashboard';
import BeginnerDashboard from './pages/BeginnerDashboard';
import LandingPage from './pages/LandingPage';

function App() {
  const { isAuthenticated, user } = useSelector(state => state.auth);

  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" />} />
        
        {isAuthenticated && (
          <>
            {user?.role === 'farmer' && (
              <Route path="/dashboard" element={<FarmerDashboard />} />
            )}
            {user?.role === 'officer' && (
              <Route path="/dashboard" element={<OfficerDashboard />} />
            )}
            {user?.role === 'beginner' && (
              <Route path="/dashboard" element={<BeginnerDashboard />} />
            )}
          </>
        )}
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;