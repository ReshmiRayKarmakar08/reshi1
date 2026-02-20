import React from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";

// IMPORT YOUR COMPONENTS
// Layout components
import Navbar from "./components/Navbar";

// Page components
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Report from "./pages/Report";
import Reports from "./pages/Reports";
import MapView from "./pages/MapView";
import Charts from "./pages/Charts"; // Import your Charts component

// Styles
import "./index.css";

// Protected Route wrapper component (optional - for authenticated routes)
const ProtectedRoute = ({ children }) => {
  // Add your authentication logic here
  const isAuthenticated = localStorage.getItem('token') || sessionStorage.getItem('token');
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

function AppContent() {
  const location = useLocation();
  
  // Define auth pages where navbar should be hidden
  const authPages = ['/login', '/signup'];
  const isAuthPage = authPages.includes(location.pathname);
  
  // Define public pages that don't require authentication
  const publicPages = ['/login', '/signup'];
  const isPublicPage = publicPages.includes(location.pathname);

  return (
    <div className="app-container">
      {/* Show Navbar only on non-auth pages */}
      {!isAuthPage && <Navbar />}
      
      <main className={isAuthPage ? "auth-layout" : "dashboard-layout"}>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* Redirect root to login or dashboard based on auth status */}
          <Route 
            path="/" 
            element={
              <Navigate to="/login" replace />
            } 
          />
          
          {/* Protected Routes - require authentication */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/map" 
            element={
              <ProtectedRoute>
                <MapView />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/report" 
            element={
              <ProtectedRoute>
                <Report />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/reports" 
            element={
              <ProtectedRoute>
                <Reports />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/charts" 
            element={
              <ProtectedRoute>
                <Charts />
              </ProtectedRoute>
            } 
          />
          
          {/* 404 Route */}
          <Route 
            path="*" 
            element={
              <div style={{ 
                textAlign: 'center', 
                padding: '50px',
                fontSize: '24px',
                color: '#666'
              }}>
                404 - Page Not Found
              </div>
            } 
          />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}