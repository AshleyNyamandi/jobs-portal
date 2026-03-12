import { Toaster } from "react-hot-toast";
import { Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "./pages/LandingPage/LandingPage.jsx"
import SignUp from "./pages/Auth/SignUp.jsx"
import Login from "./pages/Auth/Login.jsx"
import JobSeekerDashBoard from "./pages/JobSeeker/JobSeekerDashboard.jsx"
import JobDetails from "./pages/JobSeeker/JobDetails.jsx"
import SavedJobs from "./pages/JobSeeker/SavedJobs.jsx";
import JobPostingForm from "./pages/Employer/JobPostingForm.jsx";
import EmployerDashboard from "./pages/Employer/EmployerDashboard.jsx";
import ManageJobs from "./pages/Employer/ManageJobs.jsx";
import ApplicationViewer from "./pages/Employer/ApplicationViewer.jsx";
import EmployerProfilePage from "./pages/Employer/EmployerProfilePage.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";


const App = () => {
  return (
    <div>
      <Routes>
        {/* Public routes */}
        <Route path="/"  element={<LandingPage />}/>
        <Route path="/signup"  element={<SignUp />}/>
        <Route path="/login" element={<Login />}/>

        <Route path= "/find-jobs" element={<JobSeekerDashBoard />} />
        <Route path="/job/:jobId" element={<JobDetails />} />
        <Route path="/saved-jobs" element={<SavedJobs />}/>

        {/* Protected Routes */}
        <Route element={<ProtectedRoute requiredRole="employer" />}>
          <Route path="/employer-dashboard" element={<EmployerDashboard />} />
          <Route path="/post-job"  element={<JobPostingForm />} />
          <Route path="/manage-jobs"  element={<ManageJobs />}/>
          <Route path="/applications" element={<ApplicationViewer />} />
          <Route path="/company-profile" element={<EmployerProfilePage />} />
        </Route>

        {/* Catch all route */}
        {/* <Route path="*" element={<Navigate to="/"  replace/>}/> */}
      </Routes>
      <Toaster
        toastOptions={{ className: "", style: {
          fontSize: "13px"
        } }}
      />
    </div>
  );
};

export default App;