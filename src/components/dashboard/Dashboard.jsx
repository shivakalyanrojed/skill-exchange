import React, { useState } from 'react';
import { Users, Calendar, MessageSquare, User } from 'lucide-react';
import { FindPartners } from './FindPartners';
import { MySessions } from './MySessions';
import { Messages } from './Messages';
import { ProfileModal } from '../profile/ProfileModal';

export const Dashboard = () => {
  const [activeView, setActiveView] = useState('partners');
  const [showProfileModal, setShowProfileModal] = useState(false);

  const navItems = [
    { id: 'partners', icon: Users, label: 'Find Partners', component: FindPartners },
    { id: 'sessions', icon: Calendar, label: 'My Sessions', component: MySessions },
    { id: 'messages', icon: MessageSquare, label: 'Messages', component: Messages },
  ];

  const ActiveComponent = navItems.find(item => item.id === activeView)?.component || FindPartners;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow-sm p-4 md:px-8 flex justify-between items-center sticky top-0 z-10">
        <div className="text-xl font-extrabold text-gray-800">
          <span className="text-indigo-600">Skill</span>Swap
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-20">
        <ActiveComponent />
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-xl z-20">
        <div className="flex justify-around items-center h-16 max-w-xl mx-auto">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`flex flex-col items-center p-2 text-xs font-medium transition ${
                activeView === item.id 
                  ? 'text-indigo-600' 
                  : 'text-gray-500 hover:text-indigo-500'
              }`}
            >
              <item.icon className="w-6 h-6 mb-1" />
              {item.label}
            </button>
          ))}
          <button
            onClick={() => setShowProfileModal(true)}
            className="flex flex-col items-center p-2 text-xs font-medium text-gray-500 hover:text-indigo-500 transition"
          >
            <User className="w-6 h-6 mb-1" />
            Profile
          </button>
        </div>
      </div>

      <ProfileModal 
        isOpen={showProfileModal} 
        onClose={() => setShowProfileModal(false)} 
      />
    </div>
  );
};