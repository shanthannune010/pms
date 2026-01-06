import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ToastProvider } from "@/contexts/ToastContext";
import { Login } from "@/components/auth/Login";
import { ForgotPassword } from "@/components/auth/ForgotPassword";
import { ResetPassword } from "@/components/auth/ResetPassword";
import { Dashboard } from "@/pages/Dashboard";
import { DashboardHome } from "@/pages/DashboardHome";
import { UsersList } from "@/components/users/UsersList";
import Properties from "@/pages/Properties";
import CreateProperty from "@/pages/CreateProperty";
import { PropertyDetailsPage } from "@/components/properties/PropertyDetailsPage";
import { Reservations } from "@/pages/Reservations";
import { ReservationDetails } from "@/pages/ReservationDetails";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <ToastProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardHome />} />
            <Route
              path="users"
              element={
                <ProtectedRoute allowedRoles={['Property Manager']}>
                  <UsersList />
                </ProtectedRoute>
              }
            />
              <Route path="properties" element={<Properties />} />
              <Route path="properties/new" element={<CreateProperty />} />
              <Route path="properties/:id/edit" element={<CreateProperty />} />
              <Route path="properties/:id" element={<PropertyDetailsPage />} />
            <Route path="reservations" element={<Reservations />} />
            <Route path="reservations/:id" element={<ReservationDetails />} />
            <Route path="reports" element={<div className="p-6">Reports (Coming Soon)</div>} />
            <Route path="settings" element={<div className="p-6">Settings (Coming Soon)</div>} />
          </Route>

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </ToastProvider>
    </AuthProvider>
  </BrowserRouter>
);

export default App;
