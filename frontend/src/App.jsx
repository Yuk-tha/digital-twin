import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login/Login';
import StudentDashboard from './pages/Student/StudentDashboard';
import StudentProfile from './pages/Student/StudentProfile';
import WhatIfSimulation from './pages/Student/WhatIfSimulation';
import AIPredictions from './pages/Student/AIPredictions';
import StaffDashboard from './pages/Staff/StaffDashboard';
import StaffStudents from './pages/Staff/StaffStudents';
import StaffBehavioral from './pages/Staff/StaffBehavioral';
import StaffPredictions from './pages/Staff/StaffPredictions';
import StaffStudentView from './pages/Staff/StaffStudentView';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/student/dashboard" element={
            <ProtectedRoute allowedRole="student"><StudentDashboard /></ProtectedRoute>
          } />
          <Route path="/student/profile" element={
            <ProtectedRoute allowedRole="student"><StudentProfile /></ProtectedRoute>
          } />
          <Route path="/student/simulation" element={
            <ProtectedRoute allowedRole="student"><WhatIfSimulation /></ProtectedRoute>
          } />
          <Route path="/student/predictions" element={
            <ProtectedRoute allowedRole="student"><AIPredictions /></ProtectedRoute>
          } />
          <Route path="/staff/dashboard" element={
            <ProtectedRoute allowedRole="staff"><StaffDashboard /></ProtectedRoute>
          } />
          <Route path="/staff/students" element={
            <ProtectedRoute allowedRole="staff"><StaffStudents /></ProtectedRoute>
          } />
          <Route path="/staff/behavioral" element={
            <ProtectedRoute allowedRole="staff"><StaffBehavioral /></ProtectedRoute>
          } />
          <Route path="/staff/predictions" element={
            <ProtectedRoute allowedRole="staff"><StaffPredictions /></ProtectedRoute>
          } />
          <Route path="/staff/student-view/:id" element={
            <ProtectedRoute allowedRole="staff"><StaffStudentView /></ProtectedRoute>
          } />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}