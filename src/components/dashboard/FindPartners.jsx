import React, { useState, useMemo } from 'react';
import { Users, Search, GraduationCap, BookOpen } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { PartnerCard } from '../ui/PartnerCard';
import { useEffect } from 'react';


export const FindPartners = () => {
  const { user, mockUsers } = useAuth();
  const [searchType, setSearchType] = useState(
    user?.userType === 'learner' ? 'teacher' : 'learner'
  );
  const [skillQuery, setSkillQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const MAX_DISTANCE_KM = 15;

  useEffect(() => {
    if (mockUsers.length > 0) {
      setLoading(false);
    }
  }, [mockUsers]);

  const filteredPartners = useMemo(() => {
    return mockUsers
      .filter(p => p.uid !== user?.uid)
      .filter(p => p.userType === searchType)
      .filter(p => p.location.km <= MAX_DISTANCE_KM)
      .filter(p => {
        if (!skillQuery.trim()) return true;
        const query = skillQuery.toLowerCase().trim();
        return p.skills.some(skill => skill.toLowerCase().includes(query));
      });
  }, [mockUsers, user, searchType, skillQuery]);

  return (
    <div className="p-4 sm:p-8">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-6">
        Connect Locally to {searchType === 'teacher' ? 'Learn' : 'Teach'}
      </h1>
      <p className="text-gray-600 mb-8">
        Explore local partners within **{MAX_DISTANCE_KM}km** who are ready to 
        engage in 1:1 communication skill exchange sessions.
      </p>

      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search by Skill
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="e.g., Public Speaking, Interview Prep"
                value={skillQuery}
                onChange={(e) => setSkillQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
              />
              <Search className="w-5 h-5 absolute left-3 top-3.5 text-gray-400" />
            </div>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              I Want To Find...
            </label>
            <div className="flex gap-3">
              <button
                onClick={() => setSearchType('teacher')}
                className={`flex-1 py-3 rounded-lg font-semibold transition text-sm ${
                  searchType === 'teacher'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <GraduationCap className="w-4 h-4 inline mr-2" />
                People Offering Skills
              </button>
              <button
                onClick={() => setSearchType('learner')}
                className={`flex-1 py-3 rounded-lg font-semibold transition text-sm ${
                  searchType === 'learner'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <BookOpen className="w-4 h-4 inline mr-2" />
                People Seeking Skills
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredPartners.length > 0 ? (
          filteredPartners.map(partner => (
            <PartnerCard
              key={partner.uid}
              partner={partner}
              userType={user.userType}
            />
          ))
        ) : (
          <div className="lg:col-span-4 text-center py-20 text-gray-500 bg-white rounded-xl shadow-md">
            <Users className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg">
              No partners found within 15km matching your criteria.
            </p>
            <p className="text-sm mt-2">
              Try widening your search or changing the filter type.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};