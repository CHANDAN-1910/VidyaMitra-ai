import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

// =======================
// PAGES IMPORTS
// =======================
import Dashboard from "./pages/Dashboard";
import Chat from "./pages/Chat";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Notes from "./pages/Notes";
import Quiz from "./pages/Quiz";

import PDFExplain from "./pages/PDFExplain";
import Flashcards from "./pages/Flashcards";
import Timetable from "./pages/Timetable";

import HomeworkChecker from "./pages/HomeworkChecker";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import ImageSolver from "./pages/ImageSolver";

import Progress from "./pages/Progress";
import Admin from "./pages/Admin";
import Analytics from "./pages/Analytics";

// =======================
// AUTH PROTECTION
// =======================
import ProtectedRoute from "./utils/ProtectedRoute";

export default function App() {
  return (
    <Router>

      <Routes>

        {/* =======================
            AUTH ROUTES
        ======================= */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* =======================
            PROTECTED MAIN APP
        ======================= */}

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          }
        />

        <Route
          path="/notes"
          element={
            <ProtectedRoute>
              <Notes />
            </ProtectedRoute>
          }
        />

        <Route
          path="/quiz"
          element={
            <ProtectedRoute>
              <Quiz />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pdf"
          element={
            <ProtectedRoute>
              <PDFExplain />
            </ProtectedRoute>
          }
        />

        <Route
          path="/flashcards"
          element={
            <ProtectedRoute>
              <Flashcards />
            </ProtectedRoute>
          }
        />

        <Route
          path="/timetable"
          element={
            <ProtectedRoute>
              <Timetable />
            </ProtectedRoute>
          }
        />

        <Route
          path="/homework"
          element={
            <ProtectedRoute>
              <HomeworkChecker />
            </ProtectedRoute>
          }
        />

        <Route
          path="/resume"
          element={
            <ProtectedRoute>
              <ResumeAnalyzer />
            </ProtectedRoute>
          }
        />

        <Route
          path="/image-solver"
          element={
            <ProtectedRoute>
              <ImageSolver />
            </ProtectedRoute>
          }
        />

        <Route
          path="/progress"
          element={
            <ProtectedRoute>
              <Progress />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />

        {/* =======================
            📊 STEP 40.10 FIX HERE
            ANALYTICS ROUTE
        ======================= */}

        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <Analytics />
            </ProtectedRoute>
          }
        />

      </Routes>

    </Router>
  );
}