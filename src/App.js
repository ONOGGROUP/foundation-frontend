
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";

import ProtectedRoute from "./routes/ProtectedRoute";
import AdminLayout from "./routes/AdminLayout";
import PageContainer from "./routes/PageContainer";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Route */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* All Admin Pages Protected */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
