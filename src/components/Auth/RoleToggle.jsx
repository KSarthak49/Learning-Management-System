import React from 'react';
import SchoolIcon from '@mui/icons-material/School';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

const RoleToggle = ({ role, setRole }) => {
  return (
    <div className="flex bg-gray-100 p-1 rounded-full relative mb-8 border border-gray-200">
      {/* Sliding Background */}
      <div 
        className={`w-1/2 h-full absolute top-0 bg-indigo-600 rounded-full transition-all duration-300 ease-in-out shadow-md
        ${role === 'student' ? 'left-0' : 'left-1/2'}`}
      ></div>

      {/* Student Option (Left) */}
      <button
        onClick={() => setRole('student')}
        className={`flex-1 flex items-center justify-center gap-2 py-3 z-10 font-semibold transition-colors duration-300 rounded-full
        ${role === 'student' ? 'text-white' : 'text-gray-500 hover:text-gray-700'}`}
      >
        <SchoolIcon fontSize="small" />
        Student
      </button>

      {/* Instructor/Admin Option (Right) */}
      <button
        onClick={() => setRole('instructor')}
        className={`flex-1 flex items-center justify-center gap-2 py-3 z-10 font-semibold transition-colors duration-300 rounded-full
        ${role === 'instructor' ? 'text-white' : 'text-gray-500 hover:text-gray-700'}`}
      >
        <AdminPanelSettingsIcon fontSize="small" />
        Instructor/Admin
      </button>
    </div>
  );
};

export default RoleToggle;