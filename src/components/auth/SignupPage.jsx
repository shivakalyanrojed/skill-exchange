import React, { useState, useEffect } from 'react';
import { MapPin, BookOpen, GraduationCap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { geolocationService } from '../../services/geolocationService';

export const SignupPage = ({ onSwitchToLogin }) => {
  const { signUp } = useAuth();
  const [userType, setUserType] = useState('learner');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    skills: '',
    bio: '',
    city: 'Unknown'
  });
  const [coordinates, setCoordinates] = useState(null);
  const [error, setError] = useState('');
  const [locationStatus, setLocationStatus] = useState('Getting location...');

  useEffect(() => {
    getLocation();
  }, []);

  const getLocation = async () => {
    try {
      const coords = await geolocationService.getCurrentPosition();
      setCoordinates(coords);
      const city = await geolocationService.getCityFromCoords(coords.lat, coords.lng);
      setFormData(prev => ({ ...prev, city }));
      setLocationStatus(`Location: ${city}`);
    } catch (error) {
      console.error('Location error:', error);
      setLocationStatus('Location access denied - using manual city');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await signUp(formData.email, formData.password, userType, {
        name: formData.name,
        skills: formData.skills.split(',').map(s => s.trim()).filter(s => s),
        bio: formData.bio,
        city: formData.city,
        coordinates: coordinates
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-lg border-t-4 border-indigo-600">
        <div className="text-center mb-8">
          <MapPin className="w-16 h-16 mx-auto text-indigo-600 mb-4" />
          <h2 className="text-3xl font-bold text-gray-800">
            Join the Local Exchange
          </h2>
          <p className="text-gray-600 mt-2">
            Sign up to start sharing or learning communication skills.
          </p>
          <p className="text-xs text-gray-500 mt-1">{locationStatus}</p>
        </div>

        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setUserType('learner')}
            className={`flex-1 py-3 rounded-lg font-semibold transition text-sm ${
              userType === 'learner'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <BookOpen className="w-4 h-4 inline mr-2" />
            Seek a Skill
          </button>
          <button
            onClick={() => setUserType('teacher')}
            className={`flex-1 py-3 rounded-lg font-semibold transition text-sm ${
              userType === 'teacher'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <GraduationCap className="w-4 h-4 inline mr-2" />
            Offer a Skill
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
          <input
            type="text"
            name="city"
            placeholder="City (auto-detected)"
            value={formData.city}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
          <input
            type="text"
            name="skills"
            placeholder={
              userType === 'learner' 
                ? 'Skills to seek (comma-separated)' 
                : 'Skills to offer (comma-separated)'
            }
            value={formData.skills}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
          <textarea
            name="bio"
            placeholder="Tell us about your communication goals..."
            value={formData.bio}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            rows="2"
          />
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm text-center border border-red-200">
              {error}
            </div>
          )}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-md"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Already have an account?{' '}
          <button
            onClick={onSwitchToLogin}
            className="text-indigo-600 font-semibold hover:underline"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
};