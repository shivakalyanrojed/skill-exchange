import React from 'react';

export const SkillPill = ({ skill, type }) => {
  const baseClasses = "text-xs font-medium px-3 py-1 rounded-full capitalize";
  return (
    <span
      className={`${baseClasses} ${
        type === 'offer'
          ? 'bg-indigo-100 text-indigo-700'
          : 'bg-purple-100 text-purple-700'
      }`}
    >
      {skill}
    </span>
  );
};