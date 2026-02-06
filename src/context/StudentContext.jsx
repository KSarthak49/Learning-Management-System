import { createContext, useContext, useState, useEffect } from "react";

const StudentContext = createContext();

export const useStudent = () => useContext(StudentContext);

export const StudentProvider = ({ children }) => {
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  // 1. Load data from LocalStorage on startup
  useEffect(() => {
    const storedData = localStorage.getItem("enrolledCourses");
    if (storedData) {
      setEnrolledCourses(JSON.parse(storedData));
    }
  }, []);

  // 2. Save data to LocalStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("enrolledCourses", JSON.stringify(enrolledCourses));
  }, [enrolledCourses]);

  // Function to enroll in one or multiple courses
  const enroll = (courseData) => {
    setEnrolledCourses((prev) => {
      const newCourses = Array.isArray(courseData) ? courseData : [courseData];
      const uniqueCourses = newCourses.filter(
        (newC) => !prev.some((existingC) => existingC.id === newC.id)
      );

      return [...prev, ...uniqueCourses];
    });
  };
  const isEnrolled = (courseId) => {
    return enrolledCourses.some((course) => course.id === courseId);
  };

  return (
    <StudentContext.Provider value={{ enrolledCourses, enroll, isEnrolled }}>
      {children}
    </StudentContext.Provider>
  );
};