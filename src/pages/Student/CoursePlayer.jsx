import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCourses } from '../../context/CourseContext'; // <--- UPDATED: Use Context
import { useStudent } from '../../context/StudentContext'; // <--- UPDATED: Check Access

// Icons
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import MenuIcon from '@mui/icons-material/Menu';
import QuizIcon from '@mui/icons-material/Quiz'; // <--- NEW ICON
import LockIcon from '@mui/icons-material/Lock';

const CoursePlayer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // 1. Get Data from Context
  const { courses } = useCourses();
  const { isEnrolled } = useStudent();
  
  const course = courses.find((c) => c.id === parseInt(id));
  const hasAccess = isEnrolled(parseInt(id));

  // State
  // We rename 'activeVideo' to 'activeItem' because it can be a Video OR a Quiz
  const [activeItem, setActiveItem] = useState(null);
  const [expandedSections, setExpandedSections] = useState({ 0: true });
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [completedItems, setCompletedItems] = useState([]); // Track completed IDs

  // --- QUIZ STATE ---
  const [quizAnswers, setQuizAnswers] = useState({}); // { questionId: optionIndex }
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  // Initialize first item
  useEffect(() => {
    if (course && course.sections?.length > 0 && course.sections[0].items?.length > 0) {
       setActiveItem(course.sections[0].items[0]);
    }
  }, [course]);

  // --- GUARDS ---
  if (!course) return <div className="p-10 text-white bg-gray-900 h-screen">Course not found</div>;
  
  if (!hasAccess) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
         <LockIcon style={{ fontSize: 60 }} className="text-gray-500 mb-4"/>
         <h2 className="text-2xl font-bold">Access Denied</h2>
         <p className="text-gray-400 mb-6">You must purchase this course to access content.</p>
         <button onClick={() => navigate(`/course/${id}`)} className="bg-indigo-600 px-6 py-2 rounded font-bold">
            Go to Details
         </button>
      </div>
    );
  }

  // --- HANDLERS ---

  const toggleSection = (index) => {
    setExpandedSections((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const handleItemClick = (item) => {
    setActiveItem(item);
    // Reset quiz state if switching items
    setQuizAnswers({});
    setQuizSubmitted(false);
    setScore(0);
    // On mobile, close sidebar
    if(window.innerWidth < 1024) setSidebarOpen(false);
  };

  const toggleComplete = (itemId, e) => {
    e.stopPropagation();
    if (completedItems.includes(itemId)) {
      setCompletedItems(prev => prev.filter(id => id !== itemId));
    } else {
      setCompletedItems(prev => [...prev, itemId]);
    }
  };

  // --- QUIZ LOGIC ---
  const handleQuizSubmit = () => {
    let calculatedScore = 0;
    activeItem.questions.forEach(q => {
       if(quizAnswers[q.id] === q.correctAnswer) calculatedScore++;
    });
    setScore(calculatedScore);
    setQuizSubmitted(true);
    
    // Auto-mark as complete if passed (optional logic)
    if (!completedItems.includes(activeItem.id)) {
        setCompletedItems(prev => [...prev, activeItem.id]);
    }
  };

  // Helper to calculate total progress
  const totalItems = course.sections.reduce((acc, s) => acc + (s.items?.length || 0), 0);
  const progressPercentage = totalItems === 0 ? 0 : Math.round((completedItems.length / totalItems) * 100);

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white font-sans overflow-hidden">
      
      {/* ---------------- PLAYER HEADER ---------------- */}
      <div className="h-16 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-4 shrink-0 z-20 shadow-md">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/dashboard')}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <ArrowBackIcon />
          </button>
          <div className="border-l border-gray-600 h-6 mx-2"></div>
          <h1 className="text-lg font-bold truncate max-w-md">{course.title}</h1>
        </div>
        
        <div className="hidden md:flex items-center gap-3">
           <div className="text-sm text-gray-400">
             Your Progress: {progressPercentage}%
           </div>
           <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-300 hover:text-white lg:hidden">
             <MenuIcon />
           </button>
        </div>
      </div>

      {/* ---------------- MAIN LAYOUT ---------------- */}
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* 1. LEFT: CONTENT AREA (VIDEO OR QUIZ) */}
        <div className="flex-1 flex flex-col relative overflow-y-auto bg-black">
          
          {activeItem ? (
            <>
                {/* === CASE A: VIDEO PLAYER === */}
                {activeItem.type === 'video' && (
                    <>
                        <div className="w-full aspect-video bg-black flex items-center justify-center relative group border-b border-gray-800">
                            {activeItem.url ? (
                                <iframe 
                                    className="w-full h-full"
                                    src={activeItem.url.replace("watch?v=", "embed/")} 
                                    title="Video player" 
                                    frameBorder="0" 
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                    allowFullScreen
                                ></iframe>
                            ) : (
                                <div className="text-center">
                                    <PlayCircleIcon style={{ fontSize: 80 }} className="text-white/20 group-hover:text-indigo-500 transition-colors duration-300 cursor-pointer" />
                                    <p className="mt-4 text-gray-500 font-mono">Video Placeholder: {activeItem.title}</p>
                                </div>
                            )}
                        </div>

                        {/* Lesson Details */}
                        <div className="p-8 max-w-4xl mx-auto w-full">
                            <h2 className="text-2xl font-bold mb-4">{activeItem.title}</h2>
                            <p className="text-gray-300 leading-relaxed mb-6">
                                In this lesson, we cover the core concepts of <strong>{activeItem.title}</strong>.
                            </p>
                        </div>
                    </>
                )}

                {/* === CASE B: QUIZ INTERFACE === */}
                {activeItem.type === 'quiz' && (
                    <div className="p-8 max-w-3xl mx-auto w-full mt-10">
                        <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 shadow-xl">
                            
                            <div className="flex justify-between items-center mb-8 border-b border-gray-700 pb-4">
                                <h2 className="text-2xl font-bold flex items-center gap-3">
                                    <QuizIcon className="text-indigo-400" fontSize="large"/> 
                                    {activeItem.title}
                                </h2>
                                {quizSubmitted && (
                                    <span className={`px-4 py-2 rounded-lg font-bold ${score === activeItem.questions.length ? 'bg-green-900/50 text-green-400' : 'bg-yellow-900/50 text-yellow-400'}`}>
                                        Score: {score} / {activeItem.questions.length}
                                    </span>
                                )}
                            </div>

                            <div className="space-y-8">
                                {activeItem.questions?.map((q, idx) => (
                                    <div key={q.id} className="p-4 rounded-xl bg-gray-900/50 border border-gray-700">
                                        <p className="font-bold text-lg text-white mb-4">
                                            {idx+1}. {q.questionText}
                                        </p>
                                        <div className="space-y-2">
                                            {q.options.map((opt, oIdx) => {
                                                // Dynamic Styling based on state
                                                let optionClass = "border-gray-600 hover:bg-gray-700 cursor-pointer";
                                                
                                                if (quizSubmitted) {
                                                    if (oIdx === q.correctAnswer) optionClass = "bg-green-900/30 border-green-500 text-green-300"; // Correct
                                                    else if (quizAnswers[q.id] === oIdx && oIdx !== q.correctAnswer) optionClass = "bg-red-900/30 border-red-500 text-red-300"; // Wrong
                                                    else optionClass = "opacity-50 border-gray-700"; // Not selected
                                                } else if (quizAnswers[q.id] === oIdx) {
                                                    optionClass = "border-indigo-500 bg-indigo-900/30 text-indigo-300"; // Selected
                                                }

                                                return (
                                                    <div 
                                                        key={oIdx} 
                                                        onClick={() => !quizSubmitted && setQuizAnswers({...quizAnswers, [q.id]: oIdx})}
                                                        className={`p-3 border rounded-lg transition-all flex justify-between items-center ${optionClass}`}
                                                    >
                                                        <span>{opt}</span>
                                                        {quizSubmitted && oIdx === q.correctAnswer && <CheckCircleIcon className="text-green-500" fontSize="small"/>}
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {!quizSubmitted && (
                                <button 
                                    onClick={handleQuizSubmit}
                                    className="mt-8 w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg transition-all"
                                >
                                    Submit Quiz Answers
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
                Select an item to begin
            </div>
          )}
        </div>

        {/* 2. RIGHT: CURRICULUM SIDEBAR */}
        <div 
          className={`w-96 bg-gray-800 border-l border-gray-700 flex flex-col transition-all duration-300 absolute right-0 top-0 h-full z-10 lg:relative ${
            sidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0 lg:hidden'
          }`}
        >
           <div className="p-4 border-b border-gray-700 flex justify-between items-center bg-gray-850">
              <h3 className="font-bold text-gray-100">Course Content</h3>
              <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-400"><MenuIcon/></button>
           </div>

           <div className="flex-1 overflow-y-auto custom-scrollbar">
              {course.sections?.map((section, idx) => (
                <div key={idx} className="border-b border-gray-700">
                   {/* Section Header */}
                   <div 
                     onClick={() => toggleSection(idx)}
                     className="bg-gray-800 p-4 cursor-pointer hover:bg-gray-750 flex justify-between items-center sticky top-0 z-10"
                   >
                      <div>
                         <h4 className="font-bold text-sm text-gray-200">{section.title}</h4>
                         <p className="text-xs text-gray-500 mt-1">
                             {/* Count completed items in this section */}
                             {completedItems.filter(id => section.items?.find(i => i.id === id)).length} / {section.items?.length || 0} Steps
                         </p>
                      </div>
                      {expandedSections[idx] ? <KeyboardArrowUpIcon fontSize="small" className="text-gray-400"/> : <KeyboardArrowDownIcon fontSize="small" className="text-gray-400"/>}
                   </div>

                   {/* Section Items (Videos & Quizzes) */}
                   {expandedSections[idx] && (
                      <div className="bg-gray-900">
                         {section.items?.map((item) => {
                           const isActive = activeItem?.id === item.id;
                           const isCompleted = completedItems.includes(item.id);
                           
                           return (
                             <div 
                               key={item.id} 
                               onClick={() => handleItemClick(item)}
                               className={`flex gap-3 p-4 cursor-pointer hover:bg-gray-800 transition-colors ${isActive ? 'bg-gray-800 border-l-4 border-indigo-500' : 'border-l-4 border-transparent'}`}
                             >
                                <div onClick={(e) => toggleComplete(item.id, e)} className="pt-0.5">
                                   {isCompleted ? (
                                      <CheckCircleIcon fontSize="small" className="text-indigo-500 hover:text-indigo-400" />
                                   ) : (
                                      <RadioButtonUncheckedIcon fontSize="small" className="text-gray-600 hover:text-gray-400" />
                                   )}
                                </div>
                                <div>
                                   <p className={`text-sm mb-1 ${isActive ? 'text-white font-medium' : 'text-gray-400'}`}>
                                      {item.title}
                                   </p>
                                   <div className="flex items-center gap-2 text-xs text-gray-500">
                                      {/* Show Icon based on Type */}
                                      {item.type === 'video' ? (
                                          <>
                                            <PlayCircleIcon style={{ fontSize: 14 }} />
                                            {item.duration}
                                          </>
                                      ) : (
                                          <>
                                            <QuizIcon style={{ fontSize: 14 }} className="text-orange-400"/>
                                            Quiz
                                          </>
                                      )}
                                   </div>
                                </div>
                             </div>
                           );
                         })}
                      </div>
                   )}
                </div>
              ))}
           </div>
        </div>

      </div>
    </div>
  );
};

export default CoursePlayer;