import React, { useState, useEffect } from 'react';
import { Calendar, Clock, CheckCircle, XCircle, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { sessionService } from '../../services/sessionService';

export const MySessions = () => {
  const { user, mockUsers } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSessions();
  }, [user]);

  const loadSessions = async () => {
    if (!user) return;
    try {
      const userSessions = await sessionService.getUserSessions(user.uid);
      setSessions(userSessions);
    } catch (error) {
      console.error('Error loading sessions:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPartnerInfo = (session) => {
    const partnerId = session.teacherId === user.uid ? session.learnerId : session.teacherId;
    return mockUsers.find(u => u.uid === partnerId);
  };

  const handleStatusUpdate = async (sessionId, newStatus) => {
    try {
      await sessionService.updateSessionStatus(sessionId, newStatus);
      loadSessions();
    } catch (error) {
      console.error('Error updating session:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'completed': return 'bg-blue-100 text-blue-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex justify-center">
        <div className="text-gray-500">Loading sessions...</div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-6">
        My 1:1 Sessions
      </h1>
      <p className="text-gray-600 mb-4">
        View and manage your upcoming and completed skill exchange sessions.
      </p>

      {sessions.length > 0 ? (
        <div className="space-y-4">
          {sessions.map(session => {
            const partner = getPartnerInfo(session);
            const isTeacher = session.teacherId === user.uid;

            return (
              <div
                key={session.id}
                className="bg-white rounded-xl shadow-md p-6 border-l-4 border-indigo-500"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={`https://placehold.co/60x60/7c3aed/ffffff?text=${partner?.name[0] || 'U'}`}
                      alt={partner?.name}
                      className="w-14 h-14 rounded-full"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">
                        {partner?.name || 'Unknown User'}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {isTeacher ? 'You are teaching' : 'You are learning'}: {session.skill}
                      </p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(session.status)}`}>
                    {session.status.toUpperCase()}
                  </span>
                </div>

                {session.scheduledDate && (
                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">
                      {new Date(session.scheduledDate).toLocaleString()}
                    </span>
                  </div>
                )}

                <div className="flex gap-2">
                  {session.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleStatusUpdate(session.id, 'confirmed')}
                        className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Confirm
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(session.id, 'cancelled')}
                        className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition flex items-center justify-center gap-2"
                      >
                        <XCircle className="w-4 h-4" />
                        Cancel
                      </button>
                    </>
                  )}
                  {session.status === 'confirmed' && (
                    <button
                      onClick={() => handleStatusUpdate(session.id, 'completed')}
                      className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                      Mark as Completed
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 text-gray-500 bg-white rounded-xl shadow-md">
          <Calendar className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p>
            You have no scheduled sessions yet. Find a partner to start exchanging!
          </p>
        </div>
      )}
    </div>
  );
};