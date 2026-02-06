import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// 1. Context Providers (The "Brains" of the App)
import { AuthProvider } from './context/AuthContext';
import { StudentProvider } from './context/StudentContext';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import { CourseProvider } from './context/CourseContext'; 
import { NotificationProvider } from './context/NotificationContext';

// 2. Security Component
import ProtectedRoute from './components/ProtectedRoute';

// 3. Auth Pages
import Login from './pages/Login';
import Signup from './pages/Signup';

// 4. Student Pages
import CourseListing from './pages/student/CourseListing'; 
import CourseDetail from './pages/student/CourseDetail';   
import CoursePlayer from './pages/student/CoursePlayer';   

// Note: Ensure you have created these files or use placeholders
import Cart from './pages/student/Cart';                   
import MyLearning from './pages/student/MyLearning';       

// 5. Instructor Pages
import InstructorCourses from './pages/instructor/InstructorCourses';

// 6. Admin Pages
import AdminDashboard from './pages/Admin/AdminDashboard';
import UserManagement from './pages/Admin/UserManagement';
import CourseApprovals from './pages/Admin/CourseApprovals';

// --- PLACEHOLDER COMPONENTS (For pages we haven't built fully yet) ---
const ComingSoon = ({ title }) => (
  <div className="flex items-center justify-center h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
    <h1 className="text-3xl font-bold">{title} - Coming Soon</h1>
  </div>
);

function App() {
  return (
    // ORDER MATTERS: Auth > Notification > Theme > Student > Cart > Course
    <AuthProvider>
      <NotificationProvider>
        <ThemeProvider>
          <StudentProvider>
            <CartProvider>
              <CourseProvider>
                
                <Router>
                  <Routes>
                    
                    {/* --- PUBLIC ROUTES --- */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/" element={<Navigate to="/login" replace />} />

                    {/* --- STUDENT ROUTES (Role: student) --- */}
                    <Route path="/dashboard" element={
                      <ProtectedRoute allowedRoles={['student']}>
                        <CourseListing />
                      </ProtectedRoute>
                    } />

                    <Route path="/course/:id" element={
                      <ProtectedRoute allowedRoles={['student']}>
                        <CourseDetail />
                      </ProtectedRoute>
                    } />

                    <Route path="/learn/:id" element={
                      <ProtectedRoute allowedRoles={['student']}>
                        <CoursePlayer />
                      </ProtectedRoute>
                    } />

                    <Route path="/cart" element={
                      <ProtectedRoute allowedRoles={['student']}>
                        <Cart /> 
                      </ProtectedRoute>
                    } />

                    <Route path="/my-courses" element={
                      <ProtectedRoute allowedRoles={['student']}>
                        <MyLearning />
                      </ProtectedRoute>
                    } />

                    {/* --- INSTRUCTOR ROUTES (Role: instructor, admin) --- */}
                    <Route path="/instructor/courses" element={
                      <ProtectedRoute allowedRoles={['instructor', 'admin']}>
                        <InstructorCourses />
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/instructor/students" element={
                      <ProtectedRoute allowedRoles={['instructor', 'admin']}>
                         <ComingSoon title="Student Analytics" />
                      </ProtectedRoute>
                    } />

                    <Route path="/instructor/quizzes" element={
                      <ProtectedRoute allowedRoles={['instructor', 'admin']}>
                         <ComingSoon title="Quiz Management" />
                      </ProtectedRoute>
                    } />

                    {/* --- ADMIN ROUTES (Role: admin) --- */}
                    <Route path="/admin/dashboard" element={
                      <ProtectedRoute allowedRoles={['admin']}>
                         <AdminDashboard />
                      </ProtectedRoute>
                    } />

                    <Route path="/admin/users" element={
                      <ProtectedRoute allowedRoles={['admin']}>
                         <UserManagement />
                      </ProtectedRoute>
                    } />

                    <Route path="/admin/approvals" element={
                      <ProtectedRoute allowedRoles={['admin']}>
                         <CourseApprovals />
                      </ProtectedRoute>
                    } />

                    <Route path="/admin/categories" element={
                      <ProtectedRoute allowedRoles={['admin']}>
                         <ComingSoon title="Category Management" />
                      </ProtectedRoute>
                    } />

                    {/* --- 404 FALLBACK --- */}
                    <Route path="*" element={<Navigate to="/login" replace />} />

                  </Routes>
                </Router>

              </CourseProvider>
            </CartProvider>
          </StudentProvider>
        </ThemeProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;