import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

// --- HARDCODED ADMIN USER ---
const INITIAL_USERS = [
  { id: 1, name: "Alex Student", email: "student@lms.com", role: "student", status: "Active", joinDate: "2023-01-15" },
  { id: 2, name: "Dr. Angela Yu", email: "instructor@lms.com", role: "instructor", status: "Active", joinDate: "2022-11-20" },
  // 👇 VERIFY THIS LINE SAYS role: "admin"
  { id: 3, name: "System Admin", email: "admin@lms.com", role: "admin", status: "Active", joinDate: "2022-01-01" },
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [allUsers, setAllUsers] = useState(INITIAL_USERS);

  // DEBUG: Check if data loaded correctly
  useEffect(() => {
    console.log("AUTH CONTEXT LOADED. Users available:", allUsers);
  }, []);

  const login = (email, password) => {
    const foundUser = allUsers.find((u) => u.email === email);
    
    console.log("ATTEMPTING LOGIN:", email); // <--- DEBUG LOG
    console.log("FOUND USER:", foundUser);   // <--- DEBUG LOG

    if (foundUser && password === "123") {
      setUser(foundUser);
      console.log("LOGIN SUCCESS. ROLE IS:", foundUser.role); // <--- DEBUG LOG
      return { success: true, role: foundUser.role };
    }
    
    return { success: false, message: "Invalid credentials" };
  };

  const logout = () => setUser(null);
  const deleteUser = (id) => setAllUsers(prev => prev.filter(u => u.id !== id));
  const addUser = (newUser) => setAllUsers(prev => [...prev, { ...newUser, id: Date.now() }]);

  return (
    <AuthContext.Provider value={{ user, allUsers, login, logout, deleteUser, addUser }}>
      {children}
    </AuthContext.Provider>
  );
};