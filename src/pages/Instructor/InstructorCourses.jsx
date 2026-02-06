import React, { useState } from 'react';
import InstructorLayout from '../../pages/Instructor/InstructorLayout';
import AddCourseModal from '../../pages/Instructor/AddCourseModal';
import EditCourseModal from '../../pages/Instructor/EditCourseModal'; // <--- Import Edit Modal
import { useCourses } from '../../context/CourseContext';

// Icons
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';

const InstructorCourses = () => {
  const { courses, deleteCourse } = useCourses();
  
  // State for Modals
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  
  // State to track WHICH course we are editing
  const [selectedCourse, setSelectedCourse] = useState(null);

  const [search, setSearch] = useState("");

  const filteredCourses = courses.filter(c => 
     c.title.toLowerCase().includes(search.toLowerCase())
  );

  // Helper to open edit modal
  const handleEditClick = (course) => {
    setSelectedCourse(course); // 1. Save the course to state
    setIsEditOpen(true);       // 2. Open the modal
  };

  return (
    <InstructorLayout>
       <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
             <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Courses</h1>
             <p className="text-gray-500 dark:text-gray-400">Manage your content and track performance.</p>
          </div>
          <button 
            onClick={() => setIsAddOpen(true)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg transition-all"
          >
             <AddIcon fontSize="small" /> New Course
          </button>
       </div>

       {/* Search Bar */}
       <div className="mb-6 relative max-w-md">
          <SearchIcon className="absolute left-3 top-3 text-gray-400" fontSize="small"/>
          <input 
            type="text" 
            placeholder="Search your courses..." 
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            onChange={(e) => setSearch(e.target.value)}
          />
       </div>

       {/* Course Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
             <div key={course.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm hover:shadow-md transition-all group">
                
                {/* Thumbnail */}
                <div className="h-40 bg-gray-100 dark:bg-gray-700 relative">
                   <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" />
                   <div className="absolute top-2 right-2 bg-white/90 dark:bg-gray-900/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-gray-800 dark:text-white">
                      ${course.price}
                   </div>
                </div>

                {/* Content */}
                <div className="p-5">
                   <div className="mb-4">
                      <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">{course.category}</span>
                      <h3 className="font-bold text-gray-900 dark:text-white mt-1 line-clamp-1">{course.title}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{course.students || 0} Students Enrolled</p>
                   </div>
                   
                   <div className="flex gap-2 pt-4 border-t border-gray-100 dark:border-gray-700">
                      
                      {/* EDIT BUTTON */}
                      <button 
                        onClick={() => handleEditClick(course)} // <--- Connect Edit
                        className="flex-1 flex items-center justify-center gap-2 bg-gray-50 dark:bg-gray-700 hover:bg-indigo-50 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 py-2 rounded-lg text-sm font-bold transition-colors"
                      >
                         <EditIcon fontSize="small" /> Edit
                      </button>

                      {/* DELETE BUTTON */}
                      <button 
                        onClick={() => {
                           if(window.confirm('Are you sure you want to delete this course?')) {
                              deleteCourse(course.id); // <--- Connect Delete
                           }
                        }}
                        className="flex items-center justify-center px-3 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 rounded-lg transition-colors"
                      >
                         <DeleteIcon fontSize="small" />
                      </button>
                   </div>
                </div>

             </div>
          ))}
       </div>

       {/* ADD MODAL */}
       <AddCourseModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} />

       {/* EDIT MODAL */}
       <EditCourseModal 
          isOpen={isEditOpen} 
          onClose={() => setIsEditOpen(false)} 
          courseToEdit={selectedCourse} 
       />

    </InstructorLayout>
  );
};

export default InstructorCourses;