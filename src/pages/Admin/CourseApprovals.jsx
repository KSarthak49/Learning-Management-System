import React, { useState } from 'react';
import AdminLayout from '../../pages/Admin/AdminLayout';
import { useCourses } from '../../context/CourseContext';

// Icons
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import DeleteIcon from '@mui/icons-material/Delete'; // <--- Added Icon

const CourseApprovals = () => {
  const { courses, approveCourse, deleteCourse } = useCourses();
  const [activeTab, setActiveTab] = useState('pending'); // 'pending' or 'approved'

  // Filter Courses Logic
  const pendingCourses = courses.filter(c => c.status === 'Pending');
  const approvedCourses = courses.filter(c => c.status === 'Approved' || !c.status);

  const displayedCourses = activeTab === 'pending' ? pendingCourses : approvedCourses;

  // Action: Approve Course
  const handleApprove = (id) => {
    if(window.confirm("Approve this course? It will become visible to all students.")) {
        approveCourse(id);
    }
  };

  // Action: Reject (Delete Pending)
  const handleReject = (id) => {
    if(window.confirm("Reject and delete this course? This cannot be undone.")) {
        deleteCourse(id);
    }
  };

  // Action: Remove (Delete Live) <--- NEW FUNCTION
  const handleRemove = (id) => {
    if(window.confirm("Are you sure you want to remove this LIVE course? Students enrolled will lose access.")) {
        deleteCourse(id);
    }
  };

  return (
    <AdminLayout>
       <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Course Approvals</h1>
          <p className="text-gray-500">Review and approve content submitted by instructors.</p>
       </div>

       {/* Tabs */}
       <div className="flex gap-4 mb-6 border-b border-gray-200 dark:border-gray-700">
          <button 
            onClick={() => setActiveTab('pending')}
            className={`pb-3 px-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'pending' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
             Pending <span className="bg-indigo-100 text-indigo-600 text-xs px-2 py-0.5 rounded-full">{pendingCourses.length}</span>
          </button>
          <button 
            onClick={() => setActiveTab('approved')}
            className={`pb-3 px-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'approved' ? 'border-green-600 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
             Approved <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">{approvedCourses.length}</span>
          </button>
       </div>

       {/* Course List */}
       <div className="space-y-4">
          {displayedCourses.length === 0 ? (
             <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
                <p className="text-gray-500">No courses found in this category.</p>
             </div>
          ) : (
             displayedCourses.map(course => (
                <div key={course.id} className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row items-center gap-6">
                   
                   {/* Thumbnail */}
                   <div className="w-full md:w-48 h-28 bg-gray-200 rounded-lg overflow-hidden shrink-0 relative">
                      <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                         <PlayCircleOutlineIcon className="text-white"/>
                      </div>
                   </div>

                   {/* Content */}
                   <div className="flex-1 w-full text-center md:text-left">
                      <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
                         <h3 className="font-bold text-lg text-gray-800 dark:text-white">{course.title}</h3>
                         <span className="text-xs font-bold px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded uppercase w-fit mx-auto md:mx-0">
                            {course.category}
                         </span>
                      </div>
                      <p className="text-sm text-gray-500 mb-2">Instructor: <span className="font-semibold text-gray-700 dark:text-gray-300">{course.instructor}</span></p>
                      <p className="text-sm text-gray-500 line-clamp-2">{course.description || "No description provided."}</p>
                      <div className="mt-3 flex items-center justify-center md:justify-start gap-4 text-xs font-bold text-gray-400">
                         <span>${course.price}</span>
                         <span>•</span>
                         <span>{course.sections?.length || 0} Sections</span>
                      </div>
                   </div>

                   {/* Actions */}
                   <div className="flex gap-3 justify-center md:justify-end">
                      {activeTab === 'pending' ? (
                         <>
                            <button 
                               onClick={() => handleApprove(course.id)}
                               className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold text-sm transition-colors shadow-lg shadow-green-200 dark:shadow-none"
                            >
                               <CheckCircleIcon fontSize="small"/> Approve
                            </button>
                            <button 
                               onClick={() => handleReject(course.id)}
                               className="flex items-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg font-bold text-sm transition-colors"
                            >
                               <CancelIcon fontSize="small"/> Reject
                            </button>
                         </>
                      ) : (
                         // --- APPROVED TAB ACTIONS ---
                         <>
                             <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-green-600 dark:text-green-400 rounded-lg font-bold text-sm cursor-default border border-transparent">
                                <CheckCircleIcon fontSize="small"/> Live
                             </div>
                             
                             {/* Remove Button */}
                             <button 
                               onClick={() => handleRemove(course.id)}
                               className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 border border-red-200 dark:border-red-900 rounded-lg font-bold text-sm transition-colors"
                               title="Remove from platform"
                             >
                                <DeleteIcon fontSize="small"/> Remove
                             </button>
                         </>
                      )}
                   </div>

                </div>
             ))
          )}
       </div>

    </AdminLayout>
  );
};

export default CourseApprovals;