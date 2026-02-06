import React, { useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import { useCourses } from '../../context/CourseContext'; 
import { useNotifications } from '../../context/NotificationContext'; // <--- Import Notification Hook

const AddCourseModal = ({ isOpen, onClose }) => {
  const { addCourse } = useCourses();
  const { addNotification } = useNotifications(); // <--- Get function
  
  // 1. Initialize State
  const [formData, setFormData] = useState({
    title: '',
    description: '', 
    category: 'Development',
    price: '',
    thumbnail: 'https://via.placeholder.com/300x200?text=New+Course',
    instructor: 'Current User' // In a real app, you'd get this from AuthContext
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    // 1. Add Course to Global Context (Shared with Students)
    addCourse({
        ...formData,
        price: parseFloat(formData.price),
        sections: [] // Initialize empty sections for the curriculum
    });

    // 2. Trigger Notification for Students
    addNotification(
       `New Course Alert: "${formData.title}" has just been published!`, 
       'info', 
       'student' // Target Audience
    );

    // 3. Close Modal & Feedback
    onClose(); 
    alert("Course Created Successfully!");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700 transform transition-all scale-100">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-900/50">
          <h3 className="font-bold text-lg text-gray-800 dark:text-white">Create New Course</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors">
            <CloseIcon />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
           
           {/* Title Input */}
           <div>
              <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-1">Course Title</label>
              <input 
                required
                type="text" 
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="e.g., Advanced React Patterns"
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
           </div>

           {/* Description Input */}
           <div>
              <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-1">Description</label>
              <textarea 
                rows="4"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                placeholder="What is this course about?"
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              ></textarea>
           </div>

           {/* Grid: Category & Price */}
           <div className="grid grid-cols-2 gap-4">
              <div>
                 <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-1">Category</label>
                 <select 
                   className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                   onChange={(e) => setFormData({...formData, category: e.target.value})}
                 >
                    <option>Development</option>
                    <option>Design</option>
                    <option>Business</option>
                    <option>Marketing</option>
                 </select>
              </div>
              <div>
                 <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-1">Price ($)</label>
                 <input 
                   required
                   type="number" 
                   className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                   placeholder="49.99"
                   onChange={(e) => setFormData({...formData, price: e.target.value})}
                 />
              </div>
           </div>

           {/* Thumbnail Input */}
           <div>
              <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-1">Thumbnail URL</label>
              <input 
                type="text" 
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                placeholder="https://..."
                defaultValue={formData.thumbnail}
                onChange={(e) => setFormData({...formData, thumbnail: e.target.value})}
              />
           </div>

           {/* Action Buttons */}
           <div className="pt-4 flex justify-end gap-3">
              <button 
                type="button" 
                onClick={onClose}
                className="px-4 py-2 text-sm font-bold text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-6 py-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-lg shadow-indigo-200 dark:shadow-none transition-all"
              >
                Create Course
              </button>
           </div>

        </form>
      </div>
    </div>
  );
};

export default AddCourseModal;