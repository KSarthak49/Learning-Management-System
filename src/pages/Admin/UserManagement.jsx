import React, { useState } from 'react';
import AdminLayout from '../../pages/Admin/AdminLayout';
import { useAuth } from '../../context/AuthContext';

// Icons
import SearchIcon from '@mui/icons-material/Search';
import DeleteIcon from '@mui/icons-material/Delete';
import PersonIcon from '@mui/icons-material/Person';

const UserManagement = () => {
  const { allUsers, deleteUser } = useAuth(); // <--- Get Data from AuthContext
  const [search, setSearch] = useState("");

  // Filter users based on search
  const filteredUsers = allUsers.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    if(window.confirm("Are you sure you want to permanently delete this user?")) {
        deleteUser(id);
    }
  };

  return (
    <AdminLayout>
       <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">User Management</h1>
            <p className="text-gray-500">Manage student and instructor accounts.</p>
          </div>
          <div className="bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-lg shadow-sm font-bold">
            Total Users: {allUsers.length}
          </div>
       </div>

       {/* Search Bar */}
       <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm mb-6 flex items-center gap-3 border border-gray-100 dark:border-gray-700">
          <SearchIcon className="text-gray-400"/>
          <input 
            type="text" 
            placeholder="Search by name or email..." 
            className="flex-1 bg-transparent outline-none text-gray-800 dark:text-white placeholder-gray-400"
            onChange={(e) => setSearch(e.target.value)}
          />
       </div>

       {/* Users Table */}
       <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
          <table className="w-full text-left">
             <thead className="bg-gray-50 dark:bg-gray-900/50 text-gray-500 dark:text-gray-400 font-bold uppercase text-xs">
                <tr>
                   <th className="px-6 py-4">User</th>
                   <th className="px-6 py-4">Role</th>
                   <th className="px-6 py-4">Status</th>
                   <th className="px-6 py-4">Join Date</th>
                   <th className="px-6 py-4 text-right">Actions</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filteredUsers.length > 0 ? filteredUsers.map((user) => (
                   <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      <td className="px-6 py-4">
                         <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                               {user.role === 'admin' ? <PersonIcon /> : user.name.charAt(0)}
                            </div>
                            <div>
                               <p className="font-bold text-gray-800 dark:text-white text-sm">{user.name}</p>
                               <p className="text-xs text-gray-500">{user.email}</p>
                            </div>
                         </div>
                      </td>
                      <td className="px-6 py-4">
                         <span className={`text-xs font-bold px-2 py-1 rounded-full uppercase ${
                            user.role === 'admin' ? 'bg-red-100 text-red-600' :
                            user.role === 'instructor' ? 'bg-purple-100 text-purple-600' :
                            'bg-blue-100 text-blue-600'
                         }`}>
                            {user.role}
                         </span>
                      </td>
                      <td className="px-6 py-4">
                         <span className="text-xs font-bold px-2 py-1 rounded-full bg-green-100 text-green-700">
                            {user.status || 'Active'}
                         </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                         {user.joinDate || '2023-01-01'}
                      </td>
                      <td className="px-6 py-4 text-right">
                         {user.role !== 'admin' && (
                             <button 
                               onClick={() => handleDelete(user.id)}
                               className="text-gray-400 hover:text-red-500 transition-colors p-2"
                               title="Delete User"
                             >
                                <DeleteIcon fontSize="small"/>
                             </button>
                         )}
                      </td>
                   </tr>
                )) : (
                    <tr>
                        <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                            No users found matching "{search}"
                        </td>
                    </tr>
                )}
             </tbody>
          </table>
       </div>
    </AdminLayout>
  );
};

export default UserManagement;