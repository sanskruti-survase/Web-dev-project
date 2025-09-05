// src/App.jsx
import { Routes, Route } from "react-router-dom";
import SignupPage from "./pages/SignupPage";
import SigninPage from "./pages/SigninPage";
import HomePage from "./pages/HomePage";
import Secondpage from "./pages/Secondpage";
import SubjectPage from "./pages/SubjectPage";
import VideocallPage from "./pages/VideocallPage";

// 👉 Subject Dashboards
import MachineLearningDashboard from "./pages/MachineLearningDashboard";
import IoTDashboard from "./pages/IoTDashboard";
import AdvWebdevDashboard from "./pages/AdvWebdevDashboard";
import DevopsDashboard from "./pages/DevopsDashboard";
import DigitalMarketingDashboard from "./pages/DigitalMarketingDashboard";
import PCBDesigningDashboard from "./pages/PCBDesigningDashboard";

// 👉 Protected Route Wrapper
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      {/* Authentication */}
      <Route path="/" element={<SigninPage />} />      {/* 👈 Default route = Signin */}
      <Route path="/signin" element={<SigninPage />} /> {/* 👈 Explicit Signin */}
      <Route path="/signup" element={<SignupPage />} /> {/* 👈 Signup */}

      {/* Main Pages (protected) */}
      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/classes"
        element={
          <ProtectedRoute>
            <Secondpage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/subject"
        element={
          <ProtectedRoute>
            <SubjectPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/videocall"
        element={
          <ProtectedRoute>
            <VideocallPage />
          </ProtectedRoute>
        }
      />

      {/* Subject Dashboards (protected) */}
      <Route
        path="/ml"
        element={
          <ProtectedRoute>
            <MachineLearningDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/iot"
        element={
          <ProtectedRoute>
            <IoTDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/advwebdev"
        element={
          <ProtectedRoute>
            <AdvWebdevDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/devops"
        element={
          <ProtectedRoute>
            <DevopsDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/digitalmarketing"
        element={
          <ProtectedRoute>
            <DigitalMarketingDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/pcb"
        element={
          <ProtectedRoute>
            <PCBDesigningDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
