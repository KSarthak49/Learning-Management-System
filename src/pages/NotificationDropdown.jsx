import React from 'react';
import { useNotifications } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import InfoIcon from '@mui/icons-material/Info';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';

const NotificationDropdown = ({ isOpen, onClose }) => {
  const { notifications, markAsRead, clearNotifications } = useNotifications();
  const { user } = useAuth();

  if (!isOpen) return null;

  // Filter notifications relevant to the current user
  const myNotifications = notifications.filter(n => 
     n.targetRole === 'all' || n.targetRole === user?.role
  );

  return (
    <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700 z-50 animate-fade-in-up">
       
       {/* Header */}
       <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-900/50">
          <h3 className="font-bold text-gray-800 dark:text-white text-sm">Notifications</h3>
          {myNotifications.length > 0 && (
             <button onClick={clearNotifications} className="text-xs text-red-500 hover:text-red-600 flex items-center gap-1">
                <DeleteOutlineIcon fontSize="inherit"/> Clear
             </button>
          )}
       </div>

       {/* List */}
       <div className="max-h-80 overflow-y-auto">
          {myNotifications.length === 0 ? (
             <div className="p-8 text-center text-gray-400 dark:text-gray-500 text-sm">
                <NotificationsNoneOutlinedIcon fontSize="large" className="mb-2 opacity-50"/>
                <p>No new notifications</p>
             </div>
          ) : (
             myNotifications.map((note) => (
                <div 
                   key={note.id} 
                   onClick={() => markAsRead(note.id)}
                   className={`px-4 py-3 border-b border-gray-50 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors ${!note.read ? 'bg-indigo-50/30 dark:bg-indigo-900/10' : ''}`}
                >
                   <div className="flex gap-3">
                      <div className="mt-1">
                         {note.type === 'success' ? (
                            <CheckCircleIcon fontSize="small" className="text-green-500"/>
                         ) : (
                            <InfoIcon fontSize="small" className="text-indigo-500"/>
                         )}
                      </div>
                      <div>
                         <p className={`text-sm ${!note.read ? 'font-bold text-gray-800 dark:text-white' : 'text-gray-600 dark:text-gray-300'}`}>
                            {note.message}
                         </p>
                         <p className="text-xs text-gray-400 mt-1">{note.date}</p>
                      </div>
                   </div>
                </div>
             ))
          )}
       </div>
    </div>
  );
};

export default NotificationDropdown;