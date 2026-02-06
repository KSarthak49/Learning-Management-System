import React from 'react';
import SearchIcon from '@mui/icons-material/Search';
import StarIcon from '@mui/icons-material/Star';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import RestartAltIcon from '@mui/icons-material/RestartAlt';

const CourseFilters = ({ filters, setFilters, categories }) => {

  // --- Handlers ---
  const handleCategoryChange = (category) => {
    setFilters({ ...filters, category });
  };

  const handlePriceChange = (priceRange) => {
    setFilters({ ...filters, priceRange });
  };

  const handleRatingChange = (rating) => {
    setFilters({ ...filters, rating });
  };

  const handleSearchChange = (e) => {
    setFilters({ ...filters, search: e.target.value });
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      category: 'All',
      priceRange: 'All',
      rating: 0,
    });
  };

  return (
    <div className="p-6 rounded-xl shadow-sm border h-fit sticky top-24 transition-colors
      bg-white border-gray-100 
      dark:bg-gray-800 dark:border-gray-700">
      
      {/* --- HEADER --- */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold flex items-center gap-2 text-gray-800 dark:text-white">
          <FilterAltIcon className="text-indigo-600 dark:text-indigo-400" /> Filters
        </h3>
        <button 
          onClick={clearFilters}
          className="text-xs flex items-center gap-1 transition-colors
          text-gray-500 hover:text-indigo-600 
          dark:text-gray-400 dark:hover:text-indigo-400"
        >
          <RestartAltIcon fontSize="small" /> Reset
        </button>
      </div>

      {/* --- 1. SEARCH INPUT --- */}
      <div className="mb-8">
        <label className="text-xs font-bold uppercase tracking-wider mb-2 block
          text-gray-400 dark:text-gray-500">Search</label>
        <div className="relative">
          <SearchIcon className="absolute left-3 top-3 text-gray-400" fontSize="small" />
          <input 
            type="text" 
            value={filters.search}
            onChange={handleSearchChange}
            placeholder="Keyword..." 
            className="w-full pl-10 pr-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all
            bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400
            dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-500"
          />
        </div>
      </div>

      {/* --- 2. CATEGORIES --- */}
      <div className="mb-8">
        <label className="text-xs font-bold uppercase tracking-wider mb-3 block
           text-gray-400 dark:text-gray-500">Category</label>
        <div className="space-y-2">
          {['All', ...categories].map((cat) => (
            <label key={cat} className="flex items-center cursor-pointer group">
              <input 
                type="radio" 
                name="category" 
                checked={filters.category === cat}
                onChange={() => handleCategoryChange(cat)}
                className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600"
              />
              <span className={`ml-3 text-sm transition-colors ${
                filters.category === cat 
                ? 'text-indigo-700 dark:text-indigo-400 font-bold' 
                : 'text-gray-600 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'
              }`}>
                {cat}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* --- 3. RATINGS --- */}
      <div className="mb-8">
        <label className="text-xs font-bold uppercase tracking-wider mb-3 block
           text-gray-400 dark:text-gray-500">Rating</label>
        <div className="space-y-2">
          {[4.5, 4.0, 3.5, 3.0].map((rating) => (
            <label key={rating} className="flex items-center cursor-pointer group">
              <input 
                type="radio" 
                name="rating" 
                checked={filters.rating === rating}
                onChange={() => handleRatingChange(rating)}
                className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600"
              />
              <span className="ml-2 flex items-center text-sm text-gray-600 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                <span className="font-medium mr-1">{rating} & up</span>
                <div className="flex text-yellow-400">
                  <StarIcon style={{ fontSize: 16 }} />
                </div>
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* --- 4. PRICE --- */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider mb-3 block
           text-gray-400 dark:text-gray-500">Price</label>
        <div className="space-y-2">
          {[
            { label: 'All', value: 'All' },
            { label: 'Under $20', value: 'low' },
            { label: '$20 - $100', value: 'mid' },
            { label: 'Over $100', value: 'high' }
          ].map((price) => (
            <label key={price.value} className="flex items-center cursor-pointer group">
              <input 
                type="radio" 
                name="price" 
                checked={filters.priceRange === price.value}
                onChange={() => handlePriceChange(price.value)}
                className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600"
              />
              <span className={`ml-3 text-sm transition-colors ${
                filters.priceRange === price.value 
                ? 'text-indigo-700 dark:text-indigo-400 font-bold' 
                : 'text-gray-600 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'
              }`}>
                {price.label}
              </span>
            </label>
          ))}
        </div>
      </div>

    </div>
  );
};

export default CourseFilters;