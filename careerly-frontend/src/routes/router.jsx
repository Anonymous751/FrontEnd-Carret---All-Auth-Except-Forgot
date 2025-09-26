// src/routes/router.jsx
import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";
import BaseLayout from "../components/baseLayout/BaseLayout.jsx";
import AdminDashboardLayout from "../dashboardLayout/AdminDashboardLayout.jsx";
import RecruiterDashboardLayout from "../dashboardLayout/RecruiterDashboardLayout.jsx";
import UserDashboardLayout from "../dashboardLayout/UserDashboardLayout.jsx";
import Loader from "../components/ui/Loader.jsx";
import HomePage from "../pages/MainLayout/HomePage.jsx";
import VerifyEmailPage from "../components/forms/VerifyEmail.form.jsx";
import TotalUsersPage from "../pages/auth/admin/TotalUsersPage.jsx";
import TotalResumePage from "../pages/auth/admin/TotalResumePage.jsx";
import TotalApplicationsPage from "../pages/auth/admin/TotalApplicationsPage.jsx";
import AdminSettingsPage from "../pages/auth/admin/AdminSettingsPage.jsx";
import JobApply from "../pages/auth/jobs/JobApply.jsx";
import CompaniesPage from "../pages/MainLayout/CompaniesPage.jsx";
import AboutUs from "../pages/MainLayout/AboutUs.jsx";
import ResumeBuilder from "../pages/MainLayout/ResumeBuilder.jsx";
import RecruiterJobPage from "../pages/auth/jobs/Recruiter/RecruiterJobPage.jsx";

// Lazy-loaded Pages
const LoginPage = lazy(() => import("../components/forms/Login.form.jsx"));
const RegisterPage = lazy(() => import("../components/forms/Register.form.jsx"));

const AdminDashboardPage = lazy(() => import("../pages/auth/dashboardPages/AdminDashboardPage.jsx"));
const RecruiterDashboardPage = lazy(() => import("../pages/auth/dashboardPages/RecruiterDashboardPage.jsx"));
const UserDashboardPage = lazy(() => import("../pages/auth/dashboardPages/UserDashboardPage.jsx"));

const JobList = lazy(() => import("../pages/auth/jobs/JobList.jsx"));




const CreateResume = lazy(() => import("../pages/auth/resume/CreateResume.jsx"));

const UserProfile = lazy(() => import("../pages/auth/profile/UserProfile.jsx"));
const UserSettings = lazy(() => import("../pages/auth/profile/UserSettings.jsx"));

// Helper wrapper for Suspense
const Load = (Component) => (
  <Suspense fallback={<Loader />}>
    <Component />
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: "/",
    element: <BaseLayout />,
    children: [
      // Public Pages
      { index: true, element: Load(HomePage) },
      { path: "login", element: Load(LoginPage) },
      { path: "register", element: Load(RegisterPage) },
      { path: "verify-email", element: Load(VerifyEmailPage) },
      { path: "jobs", element: Load(JobApply) },
      { path: "companies", element: Load(CompaniesPage  ) },
      { path: "about", element: Load(AboutUs  ) },
      { path: "resume-builder", element: Load(ResumeBuilder  ) },

      // ------------------------
      // Admin Routes
      // ------------------------
      {
        element: <ProtectedRoute roles={["admin"]} />,
        children: [
          {
            path: "admin",
            element: <AdminDashboardLayout />,
            children: [
              { index: true, element: Load(AdminDashboardPage) },
             { path: "users", element: Load(TotalUsersPage) },
             { path: "jobs", element: Load(JobList) },
             {path:"resumes", element:Load(TotalResumePage)},
             {path:"applications", element:Load(TotalApplicationsPage)},
             {path:"settings", element:Load(AdminSettingsPage)}

            ],
          },
        ],
      },

      // ------------------------
      // Recruiter Routes
      // ------------------------
      {
        element: <ProtectedRoute roles={["recruiter"]} />,
        children: [
          {
            path: "recruiter",
            element: <RecruiterDashboardLayout />,
            children: [
              { index: true, element: Load(RecruiterDashboardPage) },
                       { path: "recruiterjobs", element: Load(RecruiterJobPage) },
              
            ],
          },
        ],
      },

      // ------------------------
      // Seeker / Job Seeker Routes
      // ------------------------
      {
        element: <ProtectedRoute roles={["seeker"]} />,
        children: [
          {
  path: "seeker",
  element: <UserDashboardLayout />, // Layout wraps the page
  children: [
    { index: true, element: <UserDashboardPage /> }, // Page content rendered inside layout
    { path: "jobs", element: <JobList /> },

    { path: "jobs/:id/apply", element: <JobApply /> },
    { path: "resume/create", element: <CreateResume /> },
    { path: "profile", element: <UserProfile /> },
    { path: "settings", element: <UserSettings /> },
  ],
},
        ],
      },
    ],
  },
]);
