// import React from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Header from "./components/Header";

// Import all page components
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ClientDashboard from "./pages/ClientDashboard";
import ProjectDashboard from "./pages/ProjectDashboard";
import AddEditClient from "./pages/AddEditClient";
import AddEditProject from "./pages/AddEditProject";
import ClientProfileView from "./pages/ClientProfileView";

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Protected Routes - require authentication */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<ClientDashboard />} />
            <Route path="/projects" element={<ProjectDashboard />} />
            <Route path="/clients/:id" element={<ClientProfileView />} />
          </Route>

          {/* Admin-only Routes - require 'admin' role */}
          <Route element={<ProtectedRoute requiredRole="admin" />}>
            <Route path="/add-client" element={<AddEditClient />} />
            <Route path="/edit-client/:id" element={<AddEditClient />} />
            <Route path="/add-project" element={<AddEditProject />} />
            <Route path="/edit-project/:id" element={<AddEditProject />} />
          </Route>

          {/* Catch-all route for 404 Not Found pages */}
          <Route path="*" element={<div>404 - Page Not Found</div>} />
        </Routes>
      </main>
    </>
  );
}

export default App;
