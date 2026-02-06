import React, { useState } from 'react'; // <--- FIXED: Added { useState }
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotifications } from '../../context/NotificationContext';

// Components
// Note: Ensure NotificationDropdown is actually in src/components/Common/
import NotificationDropdown from '../NotificationDropdown'; 

// Icons
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import SchoolIcon from '@mui/icons-material/School';
import LogoutIcon from '@mui/icons-material/Logout';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart(); 
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  
  // Notification Logic
  const { unreadCount } = useNotifications(); 
  const [showNotifications, setShowNotifications] = useState(false); // This works now!

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 w-full z-50 h-16 transition-all shadow-sm border-b 
      bg-white border-gray-200 
      dark:bg-gray-900 dark:border-gray-800">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          
          {/* LOGO */}
          <Link to="/dashboard" className="flex items-center gap-2 cursor-pointer group">
            <div className="bg-indigo-600 p-1.5 rounded-lg text-white transform group-hover:rotate-12 transition-transform">
              <SchoolIcon fontSize="medium" />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-800 dark:text-white">
              LMS<span className="text-indigo-600 dark:text-indigo-400">Pro</span>
            </span>
          </Link>

          {/* SEARCH BAR (Hidden on mobile) */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon className="text-gray-400 group-focus-within:text-indigo-500 transition-colors" fontSize="small" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border rounded-full leading-5 transition-all outline-none sm:text-sm
                bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:bg-white focus:ring-2 focus:ring-indigo-500 
                dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100 dark:placeholder-gray-400 dark:focus:bg-gray-800"
                placeholder="Search for courses..."
              />
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex items-center gap-2 sm:gap-6">
       
            {/* NOTIFICATION BUTTON */}
            <div className="relative">
               <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
               >
                  <NotificationsNoneOutlinedIcon />
                  {unreadCount > 0 && (
                     <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-gray-900"></span>
                  )}
               </button>
               
               {/* THE DROPDOWN */}
               <NotificationDropdown 
                  isOpen={showNotifications} 
                  onClose={() => setShowNotifications(false)} 
               />
            </div>

            {/* Dark Mode Toggle */}
            <button 
              onClick={toggleTheme} 
              className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
            >
              {theme === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </button>

            <Link 
              to="/my-courses" 
              className="text-sm font-medium hidden sm:block transition-colors
              text-gray-600 hover:text-indigo-600 
              dark:text-gray-300 dark:hover:text-indigo-400"
            >
              My Learning
            </Link>

            <div className="flex items-center gap-2 sm:gap-4 border-l pl-2 sm:pl-6
              border-gray-200 dark:border-gray-700">
              
              {/* CART */}
              <Link to="/cart" className="relative p-2 rounded-full transition-colors
                text-gray-500 hover:bg-gray-100 hover:text-indigo-600 
                dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-indigo-400">
                <ShoppingCartOutlinedIcon />
                {cart.length > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full animate-bounce shadow-sm font-bold">
                    {cart.length}
                  </span>
                )}
              </Link>
            </div>

            {/* USER DROPDOWN */}
            <div className="relative group">
              <button className="flex items-center gap-2 focus:outline-none">
                <div className="w-9 h-9 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-md">
                  <span className="font-bold text-sm uppercase">{user?.name ? user.name.charAt(0) : 'U'}</span>
                </div>
              </button>

              <div className="absolute right-0 top-full mt-2 w-56 rounded-xl shadow-xl py-2 hidden group-hover:block transform origin-top-right transition-all animate-fade-in-up z-50
                bg-white border border-gray-100 
                dark:bg-gray-800 dark:border-gray-700">
                
                <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
                  <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{user?.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user?.email}</p>
                </div>

                <div className="py-1">
                  <Link to="/my-courses" className="flex items-center px-4 py-2 text-sm transition-colors
                    text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 
                    dark:text-gray-200 dark:hover:bg-gray-700 dark:hover:text-white">
                    <SchoolIcon fontSize="small" className="mr-2" />
                    My Learning
                  </Link>
                </div>

                <div className="border-t border-gray-100 dark:border-gray-700 mt-1 pt-1">
                  <button onClick={handleLogout} className="flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-gray-700 transition-colors">
                    <LogoutIcon fontSize="small" className="mr-2" />
                    Sign out
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;