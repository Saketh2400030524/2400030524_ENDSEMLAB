import { useState } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";
import { Routes, Route, Navigate } from "react-router-dom";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <Routes>
      <Route path="/" element={<Login onLogin={() => setLoggedIn(true)} />} />
      <Route
        path="/dashboard"
        element={
          loggedIn ? (
            <Dashboard onLogout={() => setLoggedIn(false)} />
          ) : (
            <Navigate to="/" />
          )
        }
      />
    </Routes>
  );
}
