// 📁 frontend/src/App.jsx

import React, { Suspense } from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// ======================================================
// GLOBAL STYLES
// ======================================================
import "./styles/global.css";

// ======================================================
// COMPONENTS
// ======================================================
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";

// ======================================================
// PROTECTED ROUTE
// ======================================================
import ProtectedRoute from "./utils/ProtectedRoute";

// ======================================================
// LAZY LOADED PAGES
// ======================================================

// AUTH
const Login = React.lazy(() =>
  import("./pages/Login")
);

const Register = React.lazy(() =>
  import("./pages/Register")
);

// MAIN PAGES
const Home = React.lazy(() =>
  import("./pages/Home")
);

const Dashboard = React.lazy(() =>
  import("./pages/Dashboard")
);

// AI FEATURES
const Chat = React.lazy(() =>
  import("./pages/Chat")
);

const Tutor = React.lazy(() =>
  import("./pages/Tutor")
);

const Notes = React.lazy(() =>
  import("./pages/Notes")
);

const Quiz = React.lazy(() =>
  import("./pages/Quiz")
);

const PDFExplain = React.lazy(() =>
  import("./pages/PDFExplain")
);

const Flashcards = React.lazy(() =>
  import("./pages/Flashcards")
);

const Timetable = React.lazy(() =>
  import("./pages/Timetable")
);

const HomeworkChecker = React.lazy(() =>
  import("./pages/HomeworkChecker")
);

const ResumeAnalyzer = React.lazy(() =>
  import("./pages/ResumeAnalyzer")
);

const ImageSolver = React.lazy(() =>
  import("./pages/ImageSolver")
);

// EDUCATION
const Subjects = React.lazy(() =>
  import("./pages/Subjects")
);

const Chapters = React.lazy(() =>
  import("./pages/Chapters")
);

const Progress = React.lazy(() =>
  import("./pages/Progress")
);

// SUBSCRIPTION
const Subscription = React.lazy(() =>
  import("./pages/Subscription")
);

// TEACHER
const TeacherDashboard = React.lazy(() =>
  import("./pages/TeacherDashboard")
);

// ADMIN
const Admin = React.lazy(() =>
  import("./pages/Admin")
);

const Analytics = React.lazy(() =>
  import("./pages/Analytics")
);

const AdminAnalytics = React.lazy(() =>
  import("./pages/AdminAnalytics")
);

// SEARCH
const SearchPage = React.lazy(() =>
  import("./pages/SearchPage")
);

// ======================================================
// APP COMPONENT
// ======================================================
export default function App() {

  return (

    <div className="min-h-screen bg-black text-white">

      <Router>

        {/* ======================================================
            GLOBAL NAVBAR
        ====================================================== */}
        <Navbar />

        {/* ======================================================
            PAGE LOADER
        ====================================================== */}
        <Suspense fallback={<Loader />}>

          <Routes>

            {/* ======================================================
                PUBLIC ROUTES
            ====================================================== */}

            {/* HOME */}
            <Route
              path="/"
              element={<Home />}
            />

            {/* LOGIN */}
            <Route
              path="/login"
              element={<Login />}
            />

            {/* REGISTER */}
            <Route
              path="/register"
              element={<Register />}
            />

            {/* ======================================================
                PROTECTED ROUTES
            ====================================================== */}

            {/* DASHBOARD */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            {/* CHAT */}
            <Route
              path="/chat"
              element={
                <ProtectedRoute>
                  <Chat />
                </ProtectedRoute>
              }
            />

            {/* AI TUTOR */}
            <Route
              path="/tutor"
              element={
                <ProtectedRoute>
                  <Tutor />
                </ProtectedRoute>
              }
            />

            {/* NOTES */}
            <Route
              path="/notes"
              element={
                <ProtectedRoute>
                  <Notes />
                </ProtectedRoute>
              }
            />

            {/* QUIZ */}
            <Route
              path="/quiz"
              element={
                <ProtectedRoute>
                  <Quiz />
                </ProtectedRoute>
              }
            />

            {/* PDF EXPLAINER */}
            <Route
              path="/pdf"
              element={
                <ProtectedRoute>
                  <PDFExplain />
                </ProtectedRoute>
              }
            />

            {/* FLASHCARDS */}
            <Route
              path="/flashcards"
              element={
                <ProtectedRoute>
                  <Flashcards />
                </ProtectedRoute>
              }
            />

            {/* TIMETABLE */}
            <Route
              path="/timetable"
              element={
                <ProtectedRoute>
                  <Timetable />
                </ProtectedRoute>
              }
            />

            {/* HOMEWORK CHECKER */}
            <Route
              path="/homework"
              element={
                <ProtectedRoute>
                  <HomeworkChecker />
                </ProtectedRoute>
              }
            />

            {/* RESUME ANALYZER */}
            <Route
              path="/resume"
              element={
                <ProtectedRoute>
                  <ResumeAnalyzer />
                </ProtectedRoute>
              }
            />

            {/* IMAGE SOLVER */}
            <Route
              path="/image-solver"
              element={
                <ProtectedRoute>
                  <ImageSolver />
                </ProtectedRoute>
              }
            />

            {/* SUBJECTS */}
            <Route
              path="/subjects"
              element={
                <ProtectedRoute>
                  <Subjects />
                </ProtectedRoute>
              }
            />

            {/* CHAPTERS */}
            <Route
              path="/chapters"
              element={
                <ProtectedRoute>
                  <Chapters />
                </ProtectedRoute>
              }
            />

            {/* PROGRESS */}
            <Route
              path="/progress"
              element={
                <ProtectedRoute>
                  <Progress />
                </ProtectedRoute>
              }
            />

            {/* SUBSCRIPTION */}
            <Route
              path="/subscription"
              element={
                <ProtectedRoute>
                  <Subscription />
                </ProtectedRoute>
              }
            />

            {/* TEACHER DASHBOARD */}
            <Route
              path="/teacher-dashboard"
              element={
                <ProtectedRoute>
                  <TeacherDashboard />
                </ProtectedRoute>
              }
            />

            {/* ADMIN */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <Admin />
                </ProtectedRoute>
              }
            />

            {/* ANALYTICS */}
            <Route
              path="/analytics"
              element={
                <ProtectedRoute>
                  <Analytics />
                </ProtectedRoute>
              }
            />

            {/* ADMIN ANALYTICS */}
            <Route
              path="/admin-analytics"
              element={
                <ProtectedRoute>
                  <AdminAnalytics />
                </ProtectedRoute>
              }
            />

            {/* SEARCH */}
            <Route
              path="/search"
              element={
                <ProtectedRoute>
                  <SearchPage />
                </ProtectedRoute>
              }
            />

            {/* ======================================================
                404 ROUTE
            ====================================================== */}
            <Route
              path="*"
              element={
                <Navigate to="/" replace />
              }
            />

          </Routes>

        </Suspense>

      </Router>

    </div>

  );

}