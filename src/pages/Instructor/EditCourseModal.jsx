import React, { useState, useEffect } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import { useCourses } from '../../context/CourseContext';
import CurriculumManager from './CurriculumManager'; // <--- Import New Component

const EditCourseModal = ({ isOpen, onClose, courseToEdit }) => {
  const { updateCourse } = useCourses();
  const [activeTab, setActiveTab] = useState('basic'); // 'basic' or 'curriculum'
  
  // Initialize State
  const [formData, setFormData] = useState({
    title: '', description: '', category: '', price: '', thumbnail: ''
  });
  const [sections, setSections] = useState([]); // Separate state for curriculum

  useEffect(() => {
    if (courseToEdit) {
      setFormData({
        title: courseToEdit.title,
        description: courseToEdit.description || '',
        category: courseToEdit.category,
        price: courseToEdit.price,
        thumbnail: courseToEdit.thumbnail
      });
      setSections(courseToEdit.sections || []); // Load existing sections
    }
  }, [courseToEdit]);

  if (!isOpen || !courseToEdit) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    updateCourse(courseToEdit.id, {
        ...formData,
        price: parseFloat(formData.price),
        sections: sections // <--- Save the complex curriculum structure
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-gray-800 w-full max-w-2xl h-[90vh] rounded-2xl shadow-2xl flex flex-col border border-gray-100 dark:border-gray-700">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-900/50">
          <h3 className="font-bold text-lg text-gray-800 dark:text-white">Edit Course Content</h3>
          <button onClick={onClose}><CloseIcon className="text-gray-400 hover:text-gray-600 dark:hover:text-white"/></button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100 dark:border-gray-700">
           <button 
             onClick={() => setActiveTab('basic')}
             className={`flex-1 py-3 text-sm font-bold ${activeTab === 'basic' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
           >
             Basic Information
           </button>
           <button 
             onClick={() => setActiveTab('curriculum')}
             className={`flex-1 py-3 text-sm font-bold ${activeTab === 'curriculum' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
           >
             Curriculum & Quizzes
           </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6">
           {activeTab === 'basic' ? (
              <form id="edit-form" onSubmit={handleSubmit} className="space-y-4">
                 {/* ... Same inputs as before (Title, Desc, Price, Category, Thumb) ... */}
                 {/* COPY PASTE YOUR PREVIOUS INPUTS HERE or re-type simpler ones for brevity */}
                 <div><label className="text-xs font-bold text-gray-500">Title</label><input value={formData.title} onChange={e=>setFormData({...formData, title:e.target.value})} className="w-full border rounded p-2 dark:bg-gray-700 dark:text-white"/></div>
                 <div><label className="text-xs font-bold text-gray-500">Description</label><textarea value={formData.description} onChange={e=>setFormData({...formData, description:e.target.value})} className="w-full border rounded p-2 dark:bg-gray-700 dark:text-white" rows={3}/></div>
                 <div className="grid grid-cols-2 gap-4">
                    <div><label className="text-xs font-bold text-gray-500">Price</label><input type="number" value={formData.price} onChange={e=>setFormData({...formData, price:e.target.value})} className="w-full border rounded p-2 dark:bg-gray-700 dark:text-white"/></div>
                    <div><label className="text-xs font-bold text-gray-500">Category</label><input value={formData.category} onChange={e=>setFormData({...formData, category:e.target.value})} className="w-full border rounded p-2 dark:bg-gray-700 dark:text-white"/></div>
                 </div>
              </form>
           ) : (
              // The Curriculum Component
              <CurriculumManager sections={sections} setSections={setSections} />
           )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 dark:border-gray-700 flex justify-end gap-3">
            <button onClick={onClose} className="px-4 py-2 text-sm font-bold text-gray-500 hover:bg-gray-100 rounded-lg">Cancel</button>
            <button onClick={handleSubmit} className="px-6 py-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-lg">Save Changes</button>
        </div>
      </div>
    </div>
  );
};
export default EditCourseModal;