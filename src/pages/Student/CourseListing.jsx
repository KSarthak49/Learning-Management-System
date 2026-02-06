import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCourses } from '../../context/CourseContext'; // Live Data Context
import Navbar from '../../pages/Student/Navbar';
import Banner from './Banner';
import CourseFilters from '../../pages/Student/CourseFilters';
import CourseCard from '../../pages/Student/CourseCard'; // <--- The New Component

// Icons
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied';
import FilterListIcon from '@mui/icons-material/FilterList';

const CourseListing = () => {
  const navigate = useNavigate();
  const { courses } = useCourses(); // Get live courses from Context

  // 1. SELECT FEATURED COURSES (First 3 for the banner)
  const featuredCourses = courses.slice(0, 3);

  // 2. FILTER STATE
  const [filters, setFilters] = useState({
    search: '',
    category: 'All',
    priceRange: 'All',
    rating: 0,
  });

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // 3. DYNAMIC CATEGORIES
  const uniqueCategories = [...new Set(courses.map(course => course.category))];

  // 4. FILTERING LOGIC
  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      // A. Search Text
      const matchesSearch = 
        course.title.toLowerCase().includes(filters.search.toLowerCase()) || 
        course.instructor.toLowerCase().includes(filters.search.toLowerCase());

      // B. Category
      const matchesCategory = filters.category === 'All' || course.category === filters.category;

      // C. Rating
      const matchesRating = (course.rating || 0) >= filters.rating;

      // D. Price Logic
      let matchesPrice = true;
      const price = parseFloat(course.price);
      if (filters.priceRange === 'low') matchesPrice = price < 20;
      else if (filters.priceRange === 'mid') matchesPrice = price >= 20 && price <= 100;
      else if (filters.priceRange === 'high') matchesPrice = price > 100;

      return matchesSearch && matchesCategory && matchesRating && matchesPrice;
    });
  }, [filters, courses]);

  return (
    <div className="min-h-screen font-sans transition-colors duration-300 bg-gray-50 dark:bg-gray-900">
      
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        
        {/* HERO BANNER */}
        <div className="mb-12">
          <Banner featuredCourses={featuredCourses} />
        </div>

        {/* MAIN LAYOUT (Sidebar + Grid) */}
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* LEFT: FILTERS SIDEBAR */}
          <div className={`lg:w-1/4 ${mobileFiltersOpen ? 'block' : 'hidden lg:block'}`}>
             <CourseFilters 
                filters={filters} 
                setFilters={setFilters} 
                categories={uniqueCategories} 
             />
          </div>

          {/* RIGHT: COURSE GRID */}
          <div className="lg:w-3/4">
            
            {/* Header Area */}
            <div className="flex flex-col sm:flex-row justify-between items-end mb-6 gap-4">
              <div>
                 <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {filters.category !== 'All' ? filters.category : 'All Courses'}
                 </h2>
                 <p className="text-gray-500 dark:text-gray-400 mt-1">
                    Showing {filteredCourses.length} results
                 </p>
              </div>
              
              {/* Mobile Filter Toggle */}
              <button 
                onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-lg font-bold border transition-colors
                bg-white border-gray-300 text-gray-700 
                dark:bg-gray-800 dark:border-gray-600 dark:text-gray-200"
              >
                <FilterListIcon /> Filters
              </button>
            </div>

            {/* ----------------- EMPTY STATE ----------------- */}
            {filteredCourses.length === 0 ? (
              <div className="p-12 rounded-xl text-center border transition-colors
                bg-white border-gray-100 
                dark:bg-gray-800 dark:border-gray-700">
                <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 
                  bg-gray-50 text-gray-400 
                  dark:bg-gray-700 dark:text-gray-500">
                   <SentimentDissatisfiedIcon fontSize="large"/>
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">No courses found</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2">
                   Try adjusting your search or filters to find what you're looking for.
                </p>
                <button 
                  onClick={() => setFilters({ search: '', category: 'All', priceRange: 'All', rating: 0 })}
                  className="mt-6 font-bold hover:underline text-indigo-600 dark:text-indigo-400"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              /* ----------------- RESULTS GRID ----------------- */
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCourses.map((course) => (
                  // Uses the reusable Card component now
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseListing;