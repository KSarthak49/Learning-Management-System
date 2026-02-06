import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../pages/Student/Navbar'; // check this path
import { useStudent } from '../../context/StudentContext'; // check this path
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';

const MyLearning = () => {
  const { enrolledCourses } = useStudent();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Learning</h1>
        
        {(!enrolledCourses || enrolledCourses.length === 0) ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold text-gray-600 mb-2">No courses enrolled yet</h2>
            <p className="text-gray-400 mb-6">Start learning today by exploring our catalog.</p>
            <button 
               onClick={() => navigate('/dashboard')}
               className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-indigo-700"
            >
               Browse Courses
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {enrolledCourses.map((course) => (
              <div 
                key={course.id}
                onClick={() => navigate(`/learn/${course.id}`)}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer overflow-hidden border border-gray-100 group"
              >
                {/* Thumbnail */}
                <div className="h-40 bg-gray-200 relative">
                   <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" />
                   <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                      <PlayCircleOutlineIcon className="text-white text-5xl" />
                   </div>
                </div>

                <div className="p-4">
                  <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 h-12 leading-tight">{course.title}</h3>
                  <p className="text-xs text-gray-500 mb-4">{course.instructor}</p>
                  
                  {/* Progress Bar Mockup */}
                  <div className="w-full bg-gray-200 rounded-full h-1.5 mb-2">
                     <div className="bg-indigo-600 h-1.5 rounded-full" style={{ width: '0%' }}></div>
                  </div>
                  <p className="text-xs font-bold text-indigo-600">Start Course</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyLearning;