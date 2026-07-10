import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaTractor, FaLeaf, FaGraduationCap, FaRobot, FaMicrophone, FaChartLine } from 'react-icons/fa';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      {/* Navigation */}
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-600">🌾 CropCare</h1>
          <div className="space-x-4">
            <button onClick={() => navigate('/login')} className="text-gray-600 hover:text-green-600">
              Login
            </button>
            <button
              onClick={() => navigate('/register')}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-5xl font-bold text-gray-900 mb-4">
          Welcome to <span className="text-green-600">CropCare</span>
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          AI-Powered Agricultural Assistant for Farmers, Officers & Learners
        </p>
        <button
          onClick={() => navigate('/register')}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold mb-8"
        >
          Start Your Journey
        </button>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {[
            {
              icon: <FaTractor className="text-4xl" />,
              title: 'For Farmers',
              description: 'Get AI-powered guidance on crop care, soil management, and farming techniques'
            },
            {
              icon: <FaLeaf className="text-4xl" />,
              title: 'For Officers',
              description: 'Manage farmer problems, allocate government funds, and provide expert solutions'
            },
            {
              icon: <FaGraduationCap className="text-4xl" />,
              title: 'For Beginners',
              description: 'Learn agriculture basics, seasonal guidance, and best practices with AI'
            }
          ].map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <div className="text-green-600 mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-green-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Key Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <FaRobot className="text-3xl" />, title: 'AI Chat', desc: 'Real-time AI assistant for agricultural advice' },
              { icon: <FaMicrophone className="text-3xl" />, title: 'Voice Support', desc: 'Interact using voice commands' },
              { icon: <FaChartLine className="text-3xl" />, title: 'Analytics', desc: 'Track problems, funds, and progress' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg text-center">
                <div className="text-green-600 mb-4">{item.icon}</div>
                <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h3 className="text-3xl font-bold text-gray-900 mb-4">Ready to Transform Your Farming?</h3>
        <p className="text-gray-600 mb-8">Join thousands of farmers and agricultural professionals using CropCare</p>
        <button
          onClick={() => navigate('/register')}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold"
        >
          Create Account Now
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; 2024 CropCare. All rights reserved. | Made with ❤️ for Agriculture</p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;