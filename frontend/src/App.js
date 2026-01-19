import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./components/Home";
import Navbar from "./components/Navbar";
import OverviewPage from "./components/OverviewPage";
import ReportPage from "./components/ReportPage";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Footer from "./components/Footer";

/* 🔐 Simple auth check (improve later with JWT) */
const isAuthenticated = () => {
  return localStorage.getItem("user"); // set on login
};

/* 🧱 Dashboard Layout */
function DashboardLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

/* 🔐 Protected Route */
function PrivateRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* DASHBOARD */}
        <Route
          path="/overview"
          element={
            <PrivateRoute>
              <DashboardLayout>
                <OverviewPage />
              </DashboardLayout>
            </PrivateRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <PrivateRoute>
              <DashboardLayout>
                <ReportPage />
              </DashboardLayout>
            </PrivateRoute>
          }
        />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
