import React, { useState } from 'react';
import { Mail, Lock, LogIn, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Img from "../assets/Images/Pic5.jpg"
import axios from 'axios';

const SignIn = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const backendurl = import.meta.env.VITE_BACKEND_URL;
      const response = await axios.post(`${backendurl}/api/auth/login`, formData);
      // Do your auth logic here
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      setError('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#f5f0eb] text-[#2c2c2c]">
      {/* Left Image Panel */}
      <div className="hidden md:block w-1/2 relative">
        <img
          src={Img}
          alt="Parisian Architecture"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      {/* Right Form Panel */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-10 text-center">
            <h1 className="text-5xl font-black mb-4 tracking-wide text-[#2c2c2c]">Welcome Back</h1>
            <p className="text-[#4b4b4b] text-lg">Sign in to solve your problem</p>
          </div>

          {error && (
            <div className="bg-red-100 text-red-700 border border-red-300 p-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#ccc] bg-white text-[#2c2c2c] focus:outline-none focus:ring-2 focus:ring-[#d9b99b]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-12 py-3 rounded-lg border border-[#ccc] bg-white text-[#2c2c2c] focus:outline-none focus:ring-2 focus:ring-[#d9b99b]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#2c2c2c] hover:bg-[#1f1f1f] text-white font-semibold shadow-md transition-all duration-300 disabled:opacity-50"
            >
              {loading ? 'Signing In...' : (
                <>
                  <LogIn className="w-5 h-5" />
                  Sign In
                </>
              )}
            </button>

            <p className="text-center text-sm text-gray-600 mt-4">
              Don't have an account?{' '}
              <button
                onClick={() => navigate('/signup')}
                className="text-[#6c8b5d] hover:underline font-medium"
              >
                Sign Up
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
