
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Auth from "./components/Auth";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogin = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="app-container">
      <Sidebar 
       activePage={activePage}
  setActivePage={setActivePage}/>

      <div className="main-content">
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>

        <Dashboard activePage={activePage}/>
      </div>
    </div>
  );
}

export default App;
