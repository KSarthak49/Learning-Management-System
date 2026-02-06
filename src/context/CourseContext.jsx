import React, { createContext, useContext, useState, useEffect } from "react";
// Import static data as a "fallback" if local storage is empty
import { courses as initialData } from "../data/courses"; 

const CourseContext = createContext();

export const useCourses = () => useContext(CourseContext);

export const CourseProvider = ({ children }) => {
  // 1. Courses State
  const [courses, setCourses] = useState(() => {
    const savedCourses = localStorage.getItem("lms_courses");
    return savedCourses ? JSON.parse(savedCourses) : initialData;
  });

  // 2. Sales State (NEW: To track revenue)
  const [sales, setSales] = useState(() => {
    const savedSales = localStorage.getItem("lms_sales");
    return savedSales ? JSON.parse(savedSales) : [];
  });

  // Auto-Save Courses
  useEffect(() => {
    localStorage.setItem("lms_courses", JSON.stringify(courses));
  }, [courses]);

  // Auto-Save Sales (NEW)
  useEffect(() => {
    localStorage.setItem("lms_sales", JSON.stringify(sales));
  }, [sales]);

  // --- ACTIONS ---

  // Add a new course (Used by Instructor)
  const addCourse = (newCourse) => {
    const courseWithId = {
      ...newCourse,
      id: Date.now(), 
      rating: 0, 
      students: 0, 
      status: 'Pending', 
      sections: [] 
    };
    setCourses((prev) => [courseWithId, ...prev]);
  };

  const updateCourse = (id, updatedData) => {
    setCourses((prev) => 
      prev.map((course) => (course.id === id ? { ...course, ...updatedData } : course))
    );
  };

  const deleteCourse = (id) => {
    setCourses((prev) => prev.filter((course) => course.id !== id));
  };

  const approveCourse = (id) => {
    setCourses((prev) => 
      prev.map((course) => (course.id === id ? { ...course, status: 'Approved' } : course))
    );
  };

  // Record a Sale (NEW: Used by CourseDetail)
  const recordSale = (course) => {
    const newSale = {
        id: Date.now(),
        courseId: course.id,
        courseTitle: course.title,
        price: parseFloat(course.price),
        date: new Date().toISOString()
    };
    setSales(prev => [...prev, newSale]);
  };

  return (
    <CourseContext.Provider value={{ courses, sales, addCourse, updateCourse, deleteCourse, approveCourse, recordSale }}>
      {children}
    </CourseContext.Provider>
  );
};