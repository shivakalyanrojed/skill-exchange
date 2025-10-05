import React, { useState } from 'react';
import { Users } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginPage } from './components/auth/LoginPage';
import { SignupPage } from './components/auth/SignupPage';
import { Dashboard } from './components/dashboard/Dashboard';

const AuthContent = ({ showSignup, setShowSignup }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <Users className="w-16 h-16 animate-pulse text-indigo-600 mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Loading skill exchange...</p>
        </div>
      </div>
    );
  }

  if (user) {
    return <Dashboard />;
  }

  return showSignup ? (
    <SignupPage onSwitchToLogin={() => setShowSignup(false)} />
  ) : (
    <LoginPage onSwitchToSignup={() => setShowSignup(true)} />
  );
};

export default function App() {
  const [showSignup, setShowSignup] = useState(false);
  
  return (
    <div className="font-['Inter']">
      <AuthProvider>
        <AuthContent showSignup={showSignup} setShowSignup={setShowSignup} />
      </AuthProvider>
    </div>
  );
}