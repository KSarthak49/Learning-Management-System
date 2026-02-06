import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// Icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import GroupIcon from '@mui/icons-material/Group';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CategoryIcon from '@mui/icons-material/Category';
import LogoutIcon from '@mui/icons-material/Logout';
import SecurityIcon from '@mui/icons-material/Security';

const AdminLayout = ({ children }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: <DashboardIcon /> },
    { label: 'User Management', path: '/admin/users', icon: <GroupIcon /> },
    { label: 'Course Approvals', path: '/admin/approvals', icon: <CheckCircleIcon /> },
    { label: 'Categories', path: '/admin/categories', icon: <CategoryIcon /> },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex font-sans transition-colors">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-gray-900 text-white fixed h-full z-20 flex flex-col shadow-xl">
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-gray-800">
           <SecurityIcon className="text-red-500 mr-2"/>
           <span className="font-bold text-xl tracking-tight">Admin<span className="text-red-500">Panel</span></span>
        </div>

        {/* Menu */}
        <nav className="flex-1 py-6 px-3 space-y-1">
           {menuItems.map((item) => {
             const isActive = location.pathname === item.path;
             return (
               <Link 
                 key={item.label}
                 to={item.path}
                 className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                    isActive 
                    ? 'bg-red-600 text-white shadow-lg shadow-red-900/50' 
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                 }`}
               >
                 {item.icon}
                 {item.label}
               </Link>
             );
           })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-800">
           <button 
             onClick={handleLogout}
             className="flex w-full items-center gap-3 px-4 py-3 text-sm font-medium text-red-400 hover:bg-red-900/20 rounded-xl transition-colors"
           >
              <LogoutIcon /> Sign Out
           </button>
        </div>
      </aside>

      {/* CONTENT */}
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
         {children}
      </main>
    </div>
  );
};

export default AdminLayout;