import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const Banner = ({ featuredCourses }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredCourses.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredCourses.length) % featuredCourses.length);
  };

  // Auto-slide logic
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000); // Change every 5 seconds
    return () => clearInterval(timer);
  }, [currentIndex]);

  const currentCourse = featuredCourses[currentIndex];

  return (
    <div className="bg-gray-900 text-white rounded-2xl overflow-hidden shadow-2xl relative h-[400px] flex items-center">
      
      {/* Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 to-gray-900 z-0"></div>
      
      {/* Circle Decorations */}
      <div className="absolute -top-20 -left-20 w-60 h-60 bg-indigo-600 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-600 rounded-full opacity-20 blur-3xl"></div>

      <div className="container mx-auto px-12 z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left: Text Content */}
        <div className="flex-1 space-y-6">
          <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full font-bold text-xs uppercase tracking-wider">
            Flash Sale ⚡
          </span>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Unlock Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
              Creative Potential
            </span>
          </h2>
          <p className="text-gray-300 text-lg max-w-md">
            Get <strong>50% off</strong> on all top-rated courses this week. Invest in your future today.
          </p>
          <button className="bg-white text-indigo-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors flex items-center gap-2">
            View All Offers <ArrowForwardIcon fontSize="small" />
          </button>
        </div>

        {/* Right: Slider Card */}
        <div className="relative w-full max-w-sm hidden md:block">
          
          {/* Slider Controls */}
          <button 
            onClick={handlePrev}
            className="absolute -left-6 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/20 p-2 rounded-full backdrop-blur-sm transition-all"
          >
            <ArrowBackIosIcon className="text-white ml-1" fontSize="small" />
          </button>
          
          <button 
            onClick={handleNext}
            className="absolute -right-6 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/20 p-2 rounded-full backdrop-blur-sm transition-all"
          >
            <ArrowForwardIosIcon className="text-white" fontSize="small" />
          </button>

          {/* Card */}
          <div 
            onClick={() => navigate(`/course/${currentCourse.id}`)}
            className="bg-white text-gray-900 rounded-xl overflow-hidden shadow-lg cursor-pointer transform hover:scale-105 transition-all duration-500"
          >
            <img 
              src={currentCourse.thumbnail} 
              alt={currentCourse.title} 
              className="w-full h-48 object-cover" 
            />
            <div className="p-5">
              <h3 className="font-bold text-lg mb-2 line-clamp-1">{currentCourse.title}</h3>
              <p className="text-gray-500 text-sm mb-3">{currentCourse.instructor}</p>
              <div className="flex justify-between items-center">
                <div>
                   <span className="text-gray-400 line-through text-sm mr-2">${(currentCourse.price * 2).toFixed(2)}</span>
                   <span className="text-red-600 font-bold text-xl">${currentCourse.price}</span>
                </div>
                <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded">
                  -50%
                </span>
              </div>
            </div>
          </div>
          
          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-4">
            {featuredCourses.map((_, idx) => (
              <div 
                key={idx} 
                className={`w-2 h-2 rounded-full transition-all ${idx === currentIndex ? 'bg-white w-6' : 'bg-gray-600'}`}
              ></div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Banner;