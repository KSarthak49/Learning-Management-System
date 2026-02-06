import React, { useState } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import QuizIcon from '@mui/icons-material/Quiz';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const CurriculumManager = ({ sections, setSections }) => {
  
  // --- ACTIONS ---
  const addSection = () => {
    setSections([...sections, { id: Date.now(), title: "New Section", items: [] }]);
  };

  const deleteSection = (sectionId) => {
    setSections(sections.filter(s => s.id !== sectionId));
  };

  const updateSectionTitle = (id, newTitle) => {
    setSections(sections.map(s => s.id === id ? { ...s, title: newTitle } : s));
  };

  const addItem = (sectionId, type) => {
    setSections(sections.map(section => {
      if (section.id !== sectionId) return section;
      
      const newItem = type === 'video' 
        ? { id: Date.now(), type: 'video', title: 'New Lesson', url: '', duration: '10:00' }
        : { id: Date.now(), type: 'quiz', title: 'Section Quiz', questions: [] };

      return { ...section, items: [...section.items, newItem] };
    }));
  };

  const deleteItem = (sectionId, itemId) => {
    setSections(sections.map(s => s.id === sectionId ? { ...s, items: s.items.filter(i => i.id !== itemId) } : s));
  };

  // Generic updater for deep nested items
  const updateItem = (sectionId, itemId, field, value) => {
    setSections(sections.map(s => {
      if (s.id !== sectionId) return s;
      return {
        ...s,
        items: s.items.map(i => i.id === itemId ? { ...i, [field]: value } : i)
      };
    }));
  };

  // --- QUIZ SPECIFIC LOGIC ---
  const addQuestion = (sectionId, quizId) => {
    const newQuestion = {
        id: Date.now(),
        questionText: "New Question?",
        options: ["Option A", "Option B", "Option C", "Option D"],
        correctAnswer: 0 // Index of correct option
    };

    setSections(sections.map(s => {
        if(s.id !== sectionId) return s;
        return {
            ...s,
            items: s.items.map(item => {
                if(item.id !== quizId) return item;
                return { ...item, questions: [...(item.questions || []), newQuestion] };
            })
        };
    }));
  };

  const updateQuestion = (sectionId, quizId, qId, field, value) => {
     setSections(sections.map(s => {
        if(s.id !== sectionId) return s;
        return {
            ...s,
            items: s.items.map(item => {
                if(item.id !== quizId) return item;
                return {
                    ...item,
                    questions: item.questions.map(q => q.id === qId ? { ...q, [field]: value } : q)
                };
            })
        };
     }));
  };

  const updateOption = (sectionId, quizId, qId, optionIndex, value) => {
    setSections(sections.map(s => {
        if(s.id !== sectionId) return s;
        return {
            ...s,
            items: s.items.map(item => {
                if(item.id !== quizId) return item;
                return {
                    ...item,
                    questions: item.questions.map(q => {
                        if(q.id !== qId) return q;
                        const newOptions = [...q.options];
                        newOptions[optionIndex] = value;
                        return { ...q, options: newOptions };
                    })
                };
            })
        };
     }));
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
          <h3 className="font-bold text-gray-800 dark:text-white">Course Content</h3>
          <button onClick={addSection} className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded-lg font-bold hover:bg-indigo-200">
             + Add Section
          </button>
       </div>

       {sections.map((section, sIdx) => (
          <div key={section.id} className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
             {/* Section Header */}
             <div className="bg-gray-50 dark:bg-gray-700 p-3 flex items-center gap-2">
                <span className="font-bold text-gray-400">Section {sIdx + 1}:</span>
                <input 
                  type="text" 
                  value={section.title}
                  onChange={(e) => updateSectionTitle(section.id, e.target.value)}
                  className="bg-transparent border-b border-transparent focus:border-indigo-500 outline-none font-bold text-gray-800 dark:text-white flex-1"
                />
                <button onClick={() => deleteSection(section.id)} className="text-red-400 hover:text-red-600"><DeleteIcon fontSize="small"/></button>
             </div>

             <div className="p-4 space-y-4 bg-white dark:bg-gray-800">
                {section.items?.map((item, iIdx) => (
                   <div key={item.id} className="border border-gray-100 dark:border-gray-600 rounded-lg p-3">
                      <div className="flex justify-between items-start mb-2">
                         <div className="flex items-center gap-2">
                            {item.type === 'video' ? <VideoLibraryIcon className="text-blue-500"/> : <QuizIcon className="text-orange-500"/>}
                            <span className="text-xs font-bold uppercase text-gray-400">{item.type}</span>
                         </div>
                         <button onClick={() => deleteItem(section.id, item.id)} className="text-gray-400 hover:text-red-500"><DeleteIcon fontSize="small"/></button>
                      </div>
                      
                      {/* Common Title */}
                      <input 
                         type="text" 
                         value={item.title}
                         onChange={(e) => updateItem(section.id, item.id, 'title', e.target.value)}
                         className="w-full text-sm font-bold border rounded p-1 mb-2 bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600"
                         placeholder="Item Title"
                      />

                      {/* VIDEO FIELDS */}
                      {item.type === 'video' && (
                         <div className="grid grid-cols-3 gap-2">
                            <input 
                               type="text" 
                               value={item.url} 
                               onChange={(e) => updateItem(section.id, item.id, 'url', e.target.value)}
                               placeholder="Video URL (e.g. YouTube)" 
                               className="col-span-2 text-xs border rounded p-1 bg-white dark:bg-gray-700 dark:text-white dark:border-gray-600"
                            />
                            <input 
                               type="text" 
                               value={item.duration} 
                               onChange={(e) => updateItem(section.id, item.id, 'duration', e.target.value)}
                               placeholder="Duration (10:00)" 
                               className="text-xs border rounded p-1 bg-white dark:bg-gray-700 dark:text-white dark:border-gray-600"
                            />
                         </div>
                      )}

                      {/* QUIZ FIELDS */}
                      {item.type === 'quiz' && (
                         <div className="mt-2 space-y-3 bg-orange-50 dark:bg-orange-900/10 p-3 rounded-lg">
                            {item.questions?.map((q, qIdx) => (
                               <div key={q.id} className="bg-white dark:bg-gray-800 p-3 rounded border border-orange-100 dark:border-orange-900/30">
                                  <div className="flex gap-2 mb-2">
                                     <span className="text-xs font-bold text-orange-500">Q{qIdx+1}</span>
                                     <input 
                                       className="w-full text-sm border-b border-gray-200 dark:border-gray-600 bg-transparent outline-none dark:text-white"
                                       value={q.questionText}
                                       onChange={(e) => updateQuestion(section.id, item.id, q.id, 'questionText', e.target.value)}
                                     />
                                  </div>
                                  <div className="grid grid-cols-2 gap-2">
                                     {q.options.map((opt, oIdx) => (
                                        <div key={oIdx} className="flex items-center gap-1">
                                           <input 
                                             type="radio" 
                                             name={`correct-${q.id}`}
                                             checked={q.correctAnswer === oIdx}
                                             onChange={() => updateQuestion(section.id, item.id, q.id, 'correctAnswer', oIdx)}
                                           />
                                           <input 
                                              value={opt}
                                              onChange={(e) => updateOption(section.id, item.id, q.id, oIdx, e.target.value)}
                                              className="w-full text-xs border rounded p-1 bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600"
                                           />
                                        </div>
                                     ))}
                                  </div>
                               </div>
                            ))}
                            <button onClick={() => addQuestion(section.id, item.id)} className="w-full py-1 text-xs font-bold text-orange-600 border border-dashed border-orange-300 rounded hover:bg-orange-50">+ Add Question</button>
                         </div>
                      )}
                   </div>
                ))}
                
                {/* Add Item Buttons */}
                <div className="flex gap-2 pt-2">
                   <button onClick={() => addItem(section.id, 'video')} className="flex-1 py-2 text-xs font-bold border border-dashed border-blue-300 text-blue-600 rounded hover:bg-blue-50 dark:hover:bg-blue-900/20">
                      + Video Lesson
                   </button>
                   <button onClick={() => addItem(section.id, 'quiz')} className="flex-1 py-2 text-xs font-bold border border-dashed border-orange-300 text-orange-600 rounded hover:bg-orange-50 dark:hover:bg-orange-900/20">
                      + Quiz
                   </button>
                </div>
             </div>
          </div>
       ))}
    </div>
  );
};

export default CurriculumManager;