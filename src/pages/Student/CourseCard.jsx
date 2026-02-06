import React from 'react';
import { useNavigate } from 'react-router-dom';
import StarIcon from '@mui/icons-material/Star';

const CourseCard = ({ course }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/course/${course.id}`)}
      className="group flex flex-col h-full bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
    >
      {/* Thumbnail Area */}
      <div className="h-44 bg-gray-200 dark:bg-gray-700 relative overflow-hidden shrink-0">
         <img 
            src={course.thumbnail || "https://via.placeholder.com/300x200?text=No+Image"} 
            alt={course.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
         />
         <div className="absolute top-2 left-2 px-2 py-1 rounded text-xs font-bold backdrop-blur
           bg-white/90 text-gray-800 
           dark:bg-gray-900/90 dark:text-gray-100">
            {course.category}
         </div>
      </div>

      {/* Content Area */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-lg mb-1 line-clamp-2 h-14 leading-tight text-gray-900 dark:text-white">
          {course.title}
        </h3>
        <p className="text-sm mb-3 text-gray-500 dark:text-gray-400">
          {course.instructor}
        </p>
        
        {/* Rating */}
        <div className="flex items-center mb-4">
          <span className="font-bold mr-1 text-indigo-600 dark:text-indigo-400">
             {course.rating || 0}
          </span>
          <div className="flex text-yellow-400">
             {[...Array(5)].map((_,i) => (
                <StarIcon 
                  key={i} 
                  style={{ fontSize: 16 }} 
                  className={i < Math.floor(course.rating || 0) ? "text-yellow-400" : "text-gray-300 dark:text-gray-600"} 
                />
             ))}
          </div>
          <span className="text-xs ml-2 text-gray-400 dark:text-gray-500">
             ({course.students || 0} students)
          </span>
        </div>

        {/* Footer: Price */}
        <div className="mt-auto flex items-center justify-between border-t border-gray-50 dark:border-gray-700 pt-3">
          <span className="font-bold text-xl text-gray-900 dark:text-white">
             ${course.price}
          </span>
          
          {(course.rating >= 4.5) && ( 
            <span className="text-xs px-2 py-1 rounded font-bold text-green-700 bg-green-100 dark:text-green-300 dark:bg-green-900/30">
              Best Seller
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;