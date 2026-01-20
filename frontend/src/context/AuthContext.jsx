import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load user from sessionStorage
  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      const remainingCredits =
        (userData.totalCredits || 10) - (userData.usedCredits || 0);
      setUser({ ...userData, credits: Math.max(0, remainingCredits) });
    }
  }, []);

  // forgot password 

  // ===== VERIFY EMAIL =====
const verifyEmail = (email) => {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const exist = users.find((u) => u.email === email);
  if (!exist) throw new Error("Email does not exist");
  return true;
};

// ===== RESET PASSWORD =====
const resetPassword = (email, newPassword, confirmPassword) => {
  if (!newPassword) throw new Error("Password is required");
  if (newPassword.length < 8) throw new Error("Password must be at least 8 characters");
  if (newPassword.length > 15) throw new Error("Password cannot exceed 15 characters");
  if (!/[A-Z]/.test(newPassword)) throw new Error("Password must include an uppercase letter");
  if (!/\d/.test(newPassword)) throw new Error("Password must include a number");
  if (!/[\W_]/.test(newPassword)) throw new Error("Password must include a special symbol");
  if (newPassword !== confirmPassword) throw new Error("Passwords do not match");

  // Update in localStorage
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const updated = users.map((u) =>
    u.email === email ? { ...u, password: newPassword } : u
  );
  localStorage.setItem("users", JSON.stringify(updated));
  return true;
};


  const login = async (email, password) => {
    setLoading(true);
    try {
      const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
      const existingUser = storedUsers.find(
        (u) => u.email === email && u.password === password
      );

      if (!existingUser) throw new Error("Invalid email or password");

      const totalCredits = existingUser.totalCredits || 10;
      const usedCredits = existingUser.usedCredits || 0;
      const remainingCredits = Math.max(0, totalCredits - usedCredits);

      const userWithRemainingCredits = {
        ...existingUser,
        credits: remainingCredits,
        plan: existingUser.plan || "free",
      };

      sessionStorage.setItem("user", JSON.stringify(userWithRemainingCredits));
      setUser(userWithRemainingCredits);
      return userWithRemainingCredits;
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };
  

  // ------------------- SIGNUP WITH STRONG PASSWORD CHECK -------------------
  const signup = async (email, password, confirmPassword, name) => {
    setLoading(true);

    try {
      // 1️⃣ Check password rules
      if (password.length < 8)
        throw new Error("Password must be at least 8 characters");
      if (!/[A-Z]/.test(password))
        throw new Error("Password must include at least 1 uppercase letter");
      if (!/\d/.test(password))
        throw new Error("Password must include at least 1 number");
      if (!/[\W_]/.test(password))
        throw new Error("Password must include at least 1 special character");

      // 2️⃣ Confirm password match
      if (password !== confirmPassword)
        throw new Error("Passwords do not match");

      // 3️⃣ Name check
      if (!name || !/^[A-Za-z ]+$/.test(name))
        throw new Error("Invalid name: only alphabets allowed");

      // 4️⃣ Check if email exists
      const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
      if (storedUsers.find((u) => u.email === email))
        throw new Error("User with this email already exists");
      if (password.length > 15)
  throw new Error("Password cannot exceed 15 characters");



      // 5️⃣ Create new user
      const newUser = {
        name,
        email,
        password,
        credits: 10,
        totalCredits: 10,
        usedCredits: 0,
        plan: "free",
        createdAt: new Date().toISOString(),
        isNewUser: true,
      };

      const updatedUsers = [...storedUsers, newUser];
      localStorage.setItem("users", JSON.stringify(updatedUsers));

      return newUser;
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem("user");
  };

  const useCredits = (creditsToUse) => {
    if (user && user.credits >= creditsToUse) {
      const newUsedCredits = (user.usedCredits || 0) + creditsToUse;
      const newRemainingCredits = (user.totalCredits || 10) - newUsedCredits;

      const updatedUser = {
        ...user,
        credits: Math.max(0, newRemainingCredits),
        usedCredits: newUsedCredits,
      };

      setUser(updatedUser);
      sessionStorage.setItem("user", JSON.stringify(updatedUser));

      const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
      const updatedUsers = storedUsers.map((u) =>
        u.email === updatedUser.email ? updatedUser : u
      );
      localStorage.setItem("users", JSON.stringify(updatedUsers));

      return true;
    }
    return false;
  };

  const updateCredits = (credits) => {
    if (user) {
      const updatedUser = { ...user, credits };
      setUser(updatedUser);
      sessionStorage.setItem("user", JSON.stringify(updatedUser));

      const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
      const updatedUsers = storedUsers.map((u) =>
        u.email === updatedUser.email ? updatedUser : u
      );
      localStorage.setItem("users", JSON.stringify(updatedUsers));
    }
  };

  return (
    <AuthContext.Provider
  value={{
    user,
    loading,
    login,
    signup,
    logout,
    updateCredits,
    useCredits,
    verifyEmail,
    resetPassword, // <- ab context ke through access hoga
  }}
>

      {children}
    </AuthContext.Provider>
  );
}
