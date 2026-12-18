import { useState } from "react";
import API from "../api/axios";

function Auth({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  try {
    if (isRegister) {
      await API.post("/auth/register", {
        name,
        email,
        password
      });

      alert("Registration successful! Please login.");
      setIsRegister(false);
    } else {
      const response = await API.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", response.data.token);

      onLogin(response.data.user);
    }
  } catch (error) {
    setError(
      error.response?.data?.message || "Something went wrong"
    );
  }
};

  return (
    <div className="auth-container">
      <h2>{isRegister ? "Create Account" : "Welcome Back"}</h2>

      {error && <p>{error}</p>}

      <form onSubmit={handleSubmit}>
        {isRegister && (
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">
          {isRegister ? "Register" : "Login"}
        </button>
      </form>

      <button onClick={() => setIsRegister(!isRegister)}>
        {isRegister
          ? "Already have an account? Login"
          : "Create a new account"}
      </button>
    </div>
  );
}

export default Auth;