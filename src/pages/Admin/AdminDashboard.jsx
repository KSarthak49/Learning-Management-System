import React from 'react';
import AdminLayout from '../../pages/Admin/AdminLayout';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext'; // Import Course Context

// Icons
import GroupIcon from '@mui/icons-material/Group';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4">
     <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white ${color}`}>
        {icon}
     </div>
     <div>
        <p className="text-gray-500 dark:text-gray-400 text-sm font-bold uppercase">{title}</p>
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{value}</h3>
     </div>
  </div>
);

const AdminDashboard = () => {
  const { allUsers } = useAuth();
  // 1. Get courses AND sales from context
  const { courses, sales } = useCourses(); 

  // 2. Calculate Real Stats
  const totalCourses = courses.length;
  const pendingCourses = courses.filter(c => c.status === 'Pending').length;
  
  // Calculate Revenue: Sum up the price of all sales
  const totalRevenue = sales.reduce((acc, curr) => acc + curr.price, 0);

  return (
    <AdminLayout>
       <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">System Overview</h1>
          <p className="text-gray-500">Welcome back, Admin. Here is what's happening today.</p>
       </div>

       {/* Stats Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="Total Users" 
            value={allUsers.length} 
            icon={<GroupIcon />} 
            color="bg-blue-500"
          />
          <StatCard 
            title="Total Courses" 
            value={totalCourses} // <--- Real Data
            icon={<VideoLibraryIcon />} 
            color="bg-indigo-500"
          />
          <StatCard 
            title="Pending Approvals" 
            value={pendingCourses} 
            icon={<TrendingUpIcon />} 
            color="bg-orange-500"
          />
          <StatCard 
            title="Total Revenue" 
            value={`$${totalRevenue.toFixed(2)}`} // <--- Real Data
            icon={<AttachMoneyIcon />} 
            color="bg-green-500"
          />
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Users */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
             <h3 className="font-bold text-lg mb-4 text-gray-800 dark:text-white">Newest Users</h3>
             <div className="space-y-4">
                {allUsers.slice(-5).reverse().map(user => (
                   <div key={user.id} className="flex items-center justify-between border-b border-gray-50 dark:border-gray-700 pb-3 last:border-0">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center font-bold text-gray-500">
                            {user.name[0]}
                         </div>
                         <div>
                            <p className="font-bold text-gray-800 dark:text-white text-sm">{user.name}</p>
                            <p className="text-xs text-gray-500">{user.email}</p>
                         </div>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full font-bold ${user.role === 'instructor' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'}`}>
                         {user.role}
                      </span>
                   </div>
                ))}
             </div>
          </div>

          {/* Recent Sales (Bonus UI) */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
              <h3 className="font-bold text-lg mb-4 text-gray-800 dark:text-white">Recent Transactions</h3>
              {sales.length === 0 ? (
                  <p className="text-gray-500 text-sm">No sales yet.</p>
              ) : (
                  <div className="space-y-3">
                      {sales.slice(-5).reverse().map((sale, i) => (
                          <div key={i} className="flex justify-between items-center text-sm">
                              <span className="text-gray-600 dark:text-gray-300">{sale.courseTitle}</span>
                              <span className="font-bold text-green-600">+${sale.price}</span>
                          </div>
                      ))}
                  </div>
              )}
          </div>
       </div>

    </AdminLayout>
  );
};

export default AdminDashboard;