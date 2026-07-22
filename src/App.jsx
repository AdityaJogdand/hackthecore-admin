import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import CreateEvent from "./pages/admin/CreateEvent";
import EditEvent from "./pages/admin/EditEvent";
import ProtectedRoute from "./pages/admin/components/ProtectedRoute";

const ADMIN_LOGIN_SALT = import.meta.env.VITE_ADMIN_LOGIN_SALT;
const ADMIN_LOGIN_PATH = `/admin/login-${ADMIN_LOGIN_SALT}`;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ADMIN_LOGIN_PATH} element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/create-event" element={<ProtectedRoute><CreateEvent /></ProtectedRoute>} />
        <Route path="/admin/edit-event/:id" element={<ProtectedRoute><EditEvent /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to={ADMIN_LOGIN_PATH} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
