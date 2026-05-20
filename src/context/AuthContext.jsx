import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Manage authentication state for the travel experience.
  const [token, setToken] = useState(localStorage.getItem("travelsyncToken"));
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("travelsyncUser")) || null
  );

  // Simulated token generation for login.
  function createFakeJwt(email) {
    const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
    const payload = btoa(
      JSON.stringify({ email: email, loggedInAt: new Date().toISOString() })
    );
    return `${header}.${payload}.fake-signature`;
  }

  function signup(name, email, password) {
    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
    if (existingUsers.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, message: "Email already registered" };
    }

    const newUser = { name, email, password };
    existingUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(existingUsers));

    return { success: true, message: "Account Created Successfully" };
  }

  function login(email, password) {
    console.log("Debug login attempt:", email);
    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = existingUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (foundUser) {
      const fakeToken = createFakeJwt(foundUser.email);
      const currentUser = { email: foundUser.email, name: foundUser.name };

      localStorage.setItem("travelsyncToken", fakeToken);
      localStorage.setItem("travelsyncUser", JSON.stringify(currentUser));
      setToken(fakeToken);
      setUser(currentUser);

      return { success: true, message: "Login successful", user: currentUser };
    }

    return { success: false, message: "Invalid Email or Password" };
  }

  function logout() {
    localStorage.removeItem("travelsyncToken");
    localStorage.removeItem("travelsyncUser");
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: Boolean(token),
        signup,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

