import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const AuthContext = createContext();

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}

export function AuthProvider({ children }) {
  
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  console.log(loading);

  // Load user from sessionStorage on mount
  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");

    if (storedUser) {
      const userData = JSON.parse(storedUser);

      // Calculate remaining credits for existing users
      const remainingCredits =
        (userData.totalCredits || 10) -
        (userData.usedCredits || 0);

      setUser({
        ...userData,
        credits: Math.max(0, remainingCredits), // Never show negative credits
      });
    }
  }, []);

  const login = async (email, password) => {
    setLoading(true);

    try {
      // Get stored users from localStorage
      const storedUsers =
        JSON.parse(localStorage.getItem("users")) || [];

      const existingUser = storedUsers.find(
        (u) => u.email === email && u.password === password
      );

      if (!existingUser) {
        throw new Error("Invalid email or password");
      }

      // For existing users, calculate remaining credits
      const totalCredits = existingUser.totalCredits || 10;
      const usedCredits = existingUser.usedCredits || 0;
      const remainingCredits = Math.max(
        0,
        totalCredits - usedCredits
      );

      const userWithRemainingCredits = {
        ...existingUser,
        credits: remainingCredits,
        plan: existingUser.plan || "free",
      };

      console.log(userWithRemainingCredits);

      // Save to sessionStorage
      sessionStorage.setItem(
        "user",
        JSON.stringify(userWithRemainingCredits)
      );

      setUser(userWithRemainingCredits);
      return userWithRemainingCredits;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (email, password, name) => {
    
  
    setLoading(true);
    

    try {
      const storedUsers =
        JSON.parse(localStorage.getItem("users")) || [];

      // Check if email already exists
      const existingUser = storedUsers.find(
        (u) => u.email === email
      );

      if (existingUser) {
        throw new Error(
          "User with this email already exists"
        );
      }

      // NEW USER gets 10 free credits
      const newUser = {
        name,
        email,
        password,
        credits: 10, // Display credits
        totalCredits: 10, // Total credits allocated
        usedCredits: 0, // Credits used so far
        plan: "free", // Default plan
        createdAt: new Date().toISOString(),
        isNewUser: true, // Flag to identify new users
      };

      const updatedUsers = [...storedUsers, newUser];

      // Save users to localStorage
      localStorage.setItem(
        "users",
        JSON.stringify(updatedUsers)
      );

      // Save current session
      // sessionStorage.setItem(
      //   "user",
      //   JSON.stringify(newUser)
      // );

      // setUser(newUser);
      // navigate("/auth")
      return newUser;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };


  const logout = () => {
    setUser(null);
    sessionStorage.removeItem("user");
  };

  // Updated function to handle credit usage
  const useCredits = (creditsToUse) => {
    if (user && user.credits >= creditsToUse) {
      const newUsedCredits =
        (user.usedCredits || 0) + creditsToUse;

      const newRemainingCredits =
        (user.totalCredits || 10) - newUsedCredits;

      const updatedUser = {
        ...user,
        credits: Math.max(0, newRemainingCredits),
        usedCredits: newUsedCredits,
      };

      setUser(updatedUser);

      // Update session
      sessionStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );

      // Update in localStorage users array
      const storedUsers =
        JSON.parse(localStorage.getItem("users")) || [];

      const updatedUsers = storedUsers.map((u) =>
        u.email === updatedUser.email ? updatedUser : u
      );

      localStorage.setItem(
        "users",
        JSON.stringify(updatedUsers)
      );

      return true; // Success
    }

    return false; // Not enough credits
  };

  // Keep the old updateCredits for backward compatibility
  const updateCredits = (credits) => {
    if (user) {
      const updatedUser = {
        ...user,
        credits,
      };

      setUser(updatedUser);

      // Update session
      sessionStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );

      // Update in localStorage users array
      const storedUsers =
        JSON.parse(localStorage.getItem("users")) || [];

      const updatedUsers = storedUsers.map((u) =>
        u.email === updatedUser.email ? updatedUser : u
      );

      localStorage.setItem(
        "users",
        JSON.stringify(updatedUsers)
      );
    }
  };

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    updateCredits,
    useCredits, // New function to use credits
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
