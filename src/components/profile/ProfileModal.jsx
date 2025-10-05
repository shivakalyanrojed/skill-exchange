import React from 'react';
import { LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const ProfileModal = ({ isOpen, onClose }) => {
  const { user, signOut } = useAuth();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full">
        <div className="flex justify-between items-center mb-6 border-b pb-3">
          <h2 className="text-2xl font-bold text-gray-800">Your Profile</h2>
          <button 
            onClick={onClose} 
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <div className="text-center mb-6">
            <img
              src={`https://placehold.co/80x80/7c3aed/ffffff?text=${user?.name[0]}`}
              alt="User Avatar"
              className="w-20 h-20 rounded-full mx-auto mb-3 border-4 border-indigo-200"
            />
            <h3 className="text-xl font-bold">{user?.name}</h3>
            <p className="text-gray-500">{user?.email}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <label className="text-sm font-semibold text-gray-600 block mb-1">
              Role
            </label>
            <p className="text-lg text-gray-800 capitalize">
              {user?.userType === 'learner' ? 'Seeking a Skill' : 'Offering a Skill'}
            </p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <label className="text-sm font-semibold text-gray-600 block mb-1">
              {user?.userType === 'learner' ? 'Skills to Learn' : 'Skills to Offer'}
            </label>
            <p className="text-lg text-gray-800">
              {Array.isArray(user?.skills) ? user.skills.join(', ') : user?.skills}
            </p>
          </div>

          {user?.bio && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <label className="text-sm font-semibold text-gray-600 block mb-1">
                Bio
              </label>
              <p className="text-base text-gray-800">{user?.bio}</p>
            </div>
          )}

          <button
            onClick={signOut}
            className="w-full mt-6 flex items-center justify-center space-x-2 text-red-600 border border-red-600 py-2 rounded-lg hover:bg-red-50 transition"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};