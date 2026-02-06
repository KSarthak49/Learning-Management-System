import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCourses } from '../../context/CourseContext'; 
import { useCart } from '../../context/CartContext'; 
import { useStudent } from '../../context/StudentContext'; 
import { useNotifications } from '../../context/NotificationContext'; 
import Navbar from '../../pages/Student/Navbar';
import PaymentModal from '../../pages/Student/PaymentModal';

// Icons
import StarIcon from '@mui/icons-material/Star';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CheckIcon from '@mui/icons-material/Check';
import AllInclusiveIcon from '@mui/icons-material/AllInclusive';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import OndemandVideoIcon from '@mui/icons-material/OndemandVideo';
import QuizIcon from '@mui/icons-material/Quiz';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // 1. Context Hooks
  // Note: We get 'recordSale' here to update Admin Revenue
  const { courses, recordSale } = useCourses(); 
  const { addToCart } = useCart();
  const { enroll, isEnrolled } = useStudent(); 
  const { addNotification } = useNotifications(); 
  
  // 2. Local State
  const [activeTab, setActiveTab] = useState('overview'); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // 3. Find Course
  const course = courses.find(c => c.id === parseInt(id));

  // --- ACCESS CHECKS ---
  if (!course) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
       <div className="text-center">
          <h2 className="text-2xl font-bold">Course Not Found</h2>
          <p className="mt-2 text-gray-500">This course may have been removed.</p>
          <button onClick={() => navigate('/dashboard')} className="mt-4 text-indigo-600 font-bold hover:underline">
             Go Back
          </button>
       </div>
    </div>
  );

  const alreadyPurchased = isEnrolled(course.id);

  // --- HANDLERS ---
  const handleBuySuccess = () => {
    // 1. Enroll the student (Unlock content)
    enroll(course);         
    
    // 2. Record the Sale (Update Admin Revenue)
    recordSale(course);

    // 3. Notify the Instructor (Sale Alert)
    addNotification(
       `Cha-ching! A student just enrolled in "${course.title}"`,
       'success',
       'instructor' 
    );

    // 4. Notify the Student (Confirmation)
    addNotification(
       `Successfully purchased "${course.title}". Start learning now!`,
       'success',
       'student' 
    );

    // 5. Close & Redirect
    setIsModalOpen(false);  
    navigate('/dashboard'); 
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 font-sans transition-colors duration-300">
      <Navbar />

      <PaymentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        course={course} 
        onCheckoutSuccess={handleBuySuccess} 
      />

      {/* --- HERO SECTION --- */}
      <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 text-white pt-32 pb-32 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-pink-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 flex flex-col md:flex-row gap-12">
           <div className="md:w-2/3">
              <span className="inline-block bg-indigo-500/30 backdrop-blur-md border border-indigo-400/30 text-indigo-100 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase mb-4">
                {course.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow-sm">
                {course.title}
              </h1>
              <p className="text-lg text-indigo-100 mb-8 max-w-2xl leading-relaxed line-clamp-3">
                {course.description || "Unlock your potential with this comprehensive guide. Learn from industry experts and build real-world projects."}
              </p>
              <div className="flex flex-wrap items-center gap-6">
                 <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/10">
                    <span className="text-yellow-400 font-bold text-xl">{course.rating || 0}</span>
                    <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                           <StarIcon key={i} fontSize="small" className={i < Math.floor(course.rating || 0) ? "text-yellow-400" : "text-gray-400"} />
                        ))}
                    </div>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-400 overflow-hidden border-2 border-white/30">
                       <img src="https://i.pravatar.cc/150?img=12" alt="Instructor" className="w-full h-full object-cover"/>
                    </div>
                    <div>
                        <p className="text-xs text-indigo-200 uppercase font-bold">Instructor</p>
                        <p className="font-semibold">{course.instructor}</p>
                    </div>
                 </div>
              </div>
           </div>
           <div className="md:w-1/3 hidden md:block"></div>
        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 -mt-20 relative z-20 pb-20">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* LEFT: Tabs & Content */}
          <div className="lg:w-2/3">
             {/* Tab Navigation */}
             <div className="bg-white dark:bg-gray-800 rounded-t-xl shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-20 z-30 flex overflow-x-auto no-scrollbar transition-colors">
                {['overview', 'curriculum', 'instructor', 'reviews'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-8 py-5 font-bold text-sm uppercase tracking-wide transition-all border-b-2 whitespace-nowrap ${
                      activeTab === tab 
                      ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-900/20' 
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
             </div>

             {/* Tab Content Area */}
             <div className="bg-white dark:bg-gray-800 rounded-b-xl shadow-sm p-8 min-h-[500px] transition-colors">
                
                {/* 1. OVERVIEW */}
                {activeTab === 'overview' && (
                  <div className="space-y-8 animate-fade-in">
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-700">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                        <CheckCircleIcon className="text-indigo-600 dark:text-indigo-400" /> What you will master
                      </h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        {(course.learningPoints || ["Build production-ready applications", "Understand advanced concepts", "Best practices and patterns", "Deploying to the cloud"]).map((item, i) => (
                          <div key={i} className="flex gap-3 items-start">
                            <div className="mt-1 w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 flex items-center justify-center shrink-0">
                               <CheckIcon style={{ fontSize: 14 }} /> 
                            </div>
                            <span className="text-gray-700 dark:text-gray-300 text-sm font-medium">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Description</h3>
                      {/* Dynamic Description Display */}
                      <div className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4 whitespace-pre-line">
                        {course.description || "No description provided by the instructor."}
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. CURRICULUM */}
                {activeTab === 'curriculum' && (
                  <div className="animate-fade-in">
                    <div className="flex justify-between items-center mb-6">
                       <h3 className="text-xl font-bold text-gray-900 dark:text-white">Course Content</h3>
                       <span className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                         {course.sections?.length || 0} Sections
                       </span>
                    </div>
                    
                    {(!course.sections || course.sections.length === 0) ? (
                        <div className="text-center py-10 text-gray-500">No content added yet.</div>
                    ) : (
                        <div className="space-y-4">
                        {course.sections.map((section, idx) => (
                            <div key={section.id || idx} className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden hover:border-indigo-200 dark:hover:border-indigo-700 transition-colors">
                                <div className="bg-gray-50 dark:bg-gray-900/50 px-6 py-4 flex justify-between items-center cursor-pointer">
                                <h4 className="font-bold text-gray-800 dark:text-white flex items-center gap-3">
                                    <span className="bg-white dark:bg-gray-700 w-8 h-8 rounded-full flex items-center justify-center text-xs border border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-300">{idx + 1}</span>
                                    {section.title}
                                </h4>
                                </div>
                                <div className="divide-y divide-gray-100 dark:divide-gray-700 bg-white dark:bg-gray-800">
                                {section.items?.map(item => (
                                    <div key={item.id} className="px-6 py-3 flex items-center justify-between hover:bg-indigo-50/30 dark:hover:bg-indigo-900/20 transition-colors group">
                                        <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                                            {item.type === 'video' ? (
                                                <PlayArrowIcon fontSize="small" className="text-gray-300 dark:text-gray-500 group-hover:text-indigo-500 dark:group-hover:text-indigo-400" />
                                            ) : (
                                                <QuizIcon fontSize="small" className="text-orange-300 dark:text-orange-500 group-hover:text-orange-600" />
                                            )}
                                            <span className="text-sm font-medium group-hover:text-indigo-700 dark:group-hover:text-indigo-300">{item.title}</span>
                                        </div>
                                        <span className="text-xs text-gray-400 dark:text-gray-500">
                                            {item.type === 'video' ? item.duration : `${item.questions?.length || 0} Qs`}
                                        </span>
                                    </div>
                                ))}
                                </div>
                            </div>
                        ))}
                        </div>
                    )}
                  </div>
                )}

                {/* 3. INSTRUCTOR */}
                {activeTab === 'instructor' && (
                  <div className="animate-fade-in text-center py-8">
                     <div className="w-32 h-32 rounded-full mx-auto mb-6 overflow-hidden border-4 border-gray-100 dark:border-gray-700 shadow-lg">
                        <img src="https://i.pravatar.cc/150?img=12" alt="Instructor" className="w-full h-full object-cover"/>
                     </div>
                     <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{course.instructor}</h3>
                     <p className="text-indigo-600 dark:text-indigo-400 font-medium mb-4">Senior Software Engineer</p>
                     <p className="text-gray-600 dark:text-gray-300 max-w-lg mx-auto leading-relaxed">
                        Instructor bio would go here. Teaching is my passion and I love sharing knowledge with students around the world.
                     </p>
                  </div>
                )}

                 {/* 4. REVIEWS */}
                 {activeTab === 'reviews' && (
                  <div className="animate-fade-in space-y-6">
                     <div className="flex items-center gap-4 bg-yellow-50 dark:bg-yellow-900/20 p-6 rounded-xl border border-yellow-100 dark:border-yellow-900/30">
                        <div className="text-4xl font-bold text-yellow-500">{course.rating || 0}</div>
                        <p className="text-sm text-yellow-700 dark:text-yellow-500 font-medium">Course Rating</p>
                     </div>
                     {[1,2].map(i => (
                        <div key={i} className="border-b border-gray-100 dark:border-gray-700 pb-6 last:border-0">
                           <div className="flex items-center gap-3 mb-2">
                              <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700"></div>
                              <span className="font-bold text-sm text-gray-800 dark:text-white">Student Name</span>
                           </div>
                           <p className="text-gray-600 dark:text-gray-300 text-sm">This course was absolutely amazing. Great content!</p>
                        </div>
                     ))}
                  </div>
                )}
             </div>
          </div>

          {/* RIGHT: Floating Purchase Card */}
          <div className="lg:w-1/3 relative">
             <div className="sticky top-24">
                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700 transform lg:-translate-y-24 transition-colors">
                   <div 
                     onClick={() => !alreadyPurchased && setIsModalOpen(true)}
                     className="h-52 bg-gray-900 relative group cursor-pointer overflow-hidden"
                   >
                      <img src={course.thumbnail} alt="Preview" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"/>
                      <div className="absolute inset-0 flex items-center justify-center">
                         <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:bg-white/30 transition-all">
                            {alreadyPurchased ? <CheckCircleIcon fontSize="large" className="text-green-400" /> : <PlayArrowIcon fontSize="large" className="text-white" />}
                         </div>
                      </div>
                      <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/80 to-transparent p-4">
                         <p className="text-white text-center font-bold text-sm tracking-wide">{alreadyPurchased ? 'OWNED' : 'PREVIEW COURSE'}</p>
                      </div>
                   </div>

                   <div className="p-8">
                      {!alreadyPurchased && (
                          <>
                            <div className="flex items-baseline gap-2 mb-2">
                                <span className="text-4xl font-extrabold text-gray-900 dark:text-white">${course.price}</span>
                                <span className="text-lg text-gray-400 line-through font-medium">${(course.price * 1.5).toFixed(2)}</span>
                            </div>
                            <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs font-bold px-3 py-1 rounded-full inline-block mb-6">50% OFF • Limited Time</div>
                          </>
                      )}

                      <div className="space-y-3">
                        {alreadyPurchased ? (
                            <button 
                                onClick={() => navigate(`/learn/${course.id}`)}
                                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-200 dark:shadow-none transition-all transform active:scale-95 flex items-center justify-center gap-2"
                            >
                                <PlayArrowIcon /> Go to Course
                            </button>
                        ) : (
                            <>
                                <button onClick={() => setIsModalOpen(true)} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none transition-all transform active:scale-95">Enroll Now</button>
                                <button onClick={() => { addToCart(course); alert('Course added to cart!'); }} className="w-full bg-white dark:bg-gray-700 border-2 border-gray-100 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 text-gray-700 dark:text-white font-bold py-4 rounded-xl transition-all">Add to Cart</button>
                            </>
                        )}
                      </div>
                      
                      <div className="mt-8 space-y-4">
                         <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">This course includes:</p>
                         <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-3">
                            <li className="flex items-center gap-3"><OndemandVideoIcon fontSize="small" className="text-indigo-400"/> Lifetime Access</li>
                            <li className="flex items-center gap-3"><AllInclusiveIcon fontSize="small" className="text-indigo-400"/> All future updates</li>
                            <li className="flex items-center gap-3"><PersonOutlineIcon fontSize="small" className="text-indigo-400"/> Direct Instructor Access</li>
                         </ul>
                      </div>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CourseDetail;