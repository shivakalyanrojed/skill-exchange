import React, { useState } from 'react';
import { MapPin, MessageCircle, Calendar } from 'lucide-react';
import { SkillPill } from './SkillPill';
import { useAuth } from '../../context/AuthContext';
import { sessionService } from '../../services/sessionService';

export const PartnerCard = ({ partner }) => {
  const { user } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(partner.skills[0]);
  const [loading, setLoading] = useState(false);
  const isTeacher = partner.userType === 'teacher';

  const handleBookSession = async () => {
    if (!user || !selectedSkill) return;
    setLoading(true);

    try {
      const teacherId = isTeacher ? partner.uid : user.uid;
      const learnerId = isTeacher ? user.uid : partner.uid;

      await sessionService.createSession(teacherId, learnerId, selectedSkill);
      alert('Session request sent! Check "My Sessions" to manage it.');
      setShowModal(false);
    } catch (error) {
      console.error('Error booking session:', error);
      alert('Failed to book session. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col transition hover:shadow-xl border-t-4 border-indigo-500">
        <div className="flex items-center mb-4">
          <img
            src={`https://placehold.co/60x60/7c3aed/ffffff?text=${partner.name[0]}`}
            alt={`${partner.name} avatar`}
            className="w-14 h-14 rounded-full mr-4 object-cover"
          />
          <div>
            <h3 className="text-xl font-bold text-gray-900">{partner.name}</h3>
            <p className="text-sm text-gray-500 capitalize">
              {isTeacher ? 'Offering Skills' : 'Seeking Skills'}
            </p>
          </div>
        </div>

        <div className="flex items-center text-gray-600 text-sm mb-4">
          <MapPin className="w-4 h-4 mr-2 text-indigo-500" />
          <span className="font-semibold">{partner.location.city}</span>
          <span className="ml-2 text-xs text-gray-400">
            ({partner.location.km} km away)
          </span>
        </div>

        <p className="text-gray-700 mb-4 italic text-sm line-clamp-2">
          "{partner.bio || `Passionate about ${partner.skills[0]} and ready to connect!`}"
        </p>

        <div className="mt-auto">
          <h4 className="font-semibold text-gray-800 mb-2">
            {isTeacher ? 'Skills Offered' : 'Skills Seeking'}:
          </h4>
          <div className="flex flex-wrap gap-2 mb-4">
            {partner.skills.slice(0, 3).map((skill, index) => (
              <SkillPill 
                key={index} 
                skill={skill} 
                type={isTeacher ? 'offer' : 'seek'} 
              />
            ))}
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="mt-3 w-full bg-indigo-600 text-white p-3 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            Book Session
          </button>
        </div>
      </div>

      {/* Booking Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Book Session with {partner.name}
            </h3>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Skill:
              </label>
              <select
                value={selectedSkill}
                onChange={(e) => setSelectedSkill(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                {partner.skills.map((skill, idx) => (
                  <option key={idx} value={skill}>
                    {skill}
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg mb-4 text-sm text-blue-800">
              <p>📅 A session request will be sent to {partner.name}.</p>
              <p className="mt-2">You can schedule a time after they accept.</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                onClick={handleBookSession}
                className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Request'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};