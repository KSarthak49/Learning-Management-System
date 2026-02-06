import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// Icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import PeopleIcon from '@mui/icons-material/People';
import LogoutIcon from '@mui/icons-material/Logout';
import SchoolIcon from '@mui/icons-material/School';
import QuizIcon from '@mui/icons-material/Quiz';

const InstructorLayout = ({ children }) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { label: 'Dashboard', path: '/instructor-dashboard', icon: <DashboardIcon /> },
    { label: 'My Courses', path: '/instructor/courses', icon: <VideoLibraryIcon /> },
    { label: 'Students', path: '/instructor/students', icon: <PeopleIcon /> },
    { label: 'Quizzes', path: '/instructor/quizzes', icon: <QuizIcon /> },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans dark:bg-gray-900 transition-colors">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 fixed h-full z-10 flex flex-col transition-colors">
        
        {/* Logo Area */}
        <div className="h-16 flex items-center px-8 border-b border-gray-100 dark:border-gray-700">
           <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
              <SchoolIcon />
              <span className="font-bold text-xl tracking-tight text-gray-800 dark:text-white">
                LMS<span className="text-indigo-600 dark:text-indigo-400">Instructor</span>
              </span>
           </div>
        </div>

        {/* User Info */}
        <div className="p-6 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 flex items-center justify-center font-bold">
                 {user?.name ? user.name.charAt(0) : 'I'}
              </div>
              <div>
                 <p className="text-sm font-bold text-gray-900 dark:text-white">{user?.name || 'Instructor'}</p>
                 <p className="text-xs text-gray-500 dark:text-gray-400">Senior Instructor</p>
              </div>
           </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
           {menuItems.map((item) => {
             const isActive = location.pathname === item.path;
             return (
               <Link 
                 key={item.label}
                 to={item.path}
                 className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                    isActive 
                    ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                 }`}
               >
                 {item.icon}
                 {item.label}
               </Link>
             );
           })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-100 dark:border-gray-700">
           <button 
             onClick={handleLogout}
             className="flex w-full items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-colors"
           >
              <LogoutIcon /> Sign Out
           </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 ml-64 p-8">
         {children}
      </main>

    </div>
  );
};

export default InstructorLayout;