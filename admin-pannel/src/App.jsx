import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./components/AdminLayout";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import DashboardNew from "./pages/DashboardNew";
import Architects from "./pages/Architects";
import Engineers from "./pages/Engineers";
import Exhibitors from "./pages/Exhibitors";
import Payments from "./pages/Payments";
import Contact from "./pages/Contact";
import Registrations from "./pages/Registrations";
import RegistrationDetailsPage from "./pages/RegistrationDetailsPage";
import RegistrationPayments from "./pages/RegistrationPayments";

const ComingSoon = ({ title }) => {
  return (
    <div className="bg-white rounded-xl border border-neutral-200 p-10">

      <h1 className="text-2xl font-bold text-neutral-900">
        {title}
      </h1>

      <p className="text-neutral-500 mt-3">
        This module is under development.
      </p>

    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>

      <AuthProvider>

        <Routes>

          {/* Public Routes */}

          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />

          <Route path="/login" element={<Login />} />

          {/* Protected Routes */}

          <Route element={<ProtectedRoute />}>

            <Route element={<AdminLayout />}>

              {/* <Route
                path="/dashboard"
                element={<Dashboard />}
              /> */}

              <Route
                path="/dashboard"
                element={<DashboardNew />}
              />

              <Route
                path="/dashboard-new"
                element={<DashboardNew />}
              />

              <Route
                path="/architects"
                element={<Architects />}
              />

              <Route
                path="/engineers"
                element={<Engineers />}
              />

              <Route
                path="/exhibitors"
                element={<Exhibitors />}
              />

              <Route
                path="/payments"
                element={<Payments />}
              />

              <Route
                path="/contact"
                element={<Contact />}
              />

              <Route
                path="/registrations"
                element={<Registrations />}
              />

              <Route
                path="/registrations/laa-members"
                element={<Navigate to="/registrations?tab=laa_members" replace />}
              />

              <Route
                path="/registrations/non-laa-members"
                element={<Navigate to="/registrations?tab=supporting_organisation" replace />}
              />

              <Route
                path="/registrations/students"
                element={<Navigate to="/registrations?tab=students" replace />}
              />

              <Route
                path="/registrations/:id"
                element={<RegistrationDetailsPage />}
              />

              <Route
                path="/registration-payments"
                element={<RegistrationPayments />}
              />

              <Route
                path="/settings"
                element={<ComingSoon title="Settings" />}
              />

            </Route>

          </Route>

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

      </AuthProvider>

    </BrowserRouter>
  );
};

export default App;