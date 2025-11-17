import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../features/auth/LoginPage";
import AppLayout from "../layout/AppLayout";
import Dashboard from "../pages/Dashboard";
import UsersList from "../pages/UsersList";
import { useSelector } from "react-redux";
import ProductsList from "../pages/ProductsList";
import CreateUser from "../pages/CreateUser";
import EditUser from "../pages/EditUser";
import CreateProduct from "../pages/CreateProduct";
import EditProduct from "../pages/EditProduct";
import ProductDetails from "../pages/ProductDetails";
import Settings from "../pages/Settings";

// Protected route
const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const { user } = useSelector((state) => state.auth);

  if (!token) return <Navigate to="/login" replace />;

  if (role && user?.role !== role) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public */}
        <Route path="/login" element={<LoginPage />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Dashboard />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Users (Admin Only) */}
        <Route
          path="/users"
          element={
            <ProtectedRoute role="admin">
              <AppLayout>
                <UsersList />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/users/create"
          element={
            <ProtectedRoute role="admin">
              <AppLayout>
                <CreateUser />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/users/:id/edit"
          element={
            <ProtectedRoute role="admin">
              <AppLayout>
                <EditUser />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Products */}
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <AppLayout>
                <ProductsList />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/products/create"
          element={
            <ProtectedRoute role="admin">
              <AppLayout>
                <CreateProduct />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/products/:id/edit"
          element={
            <ProtectedRoute role="admin">
              <AppLayout>
                <EditProduct />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/products/:id"
          element={
            <ProtectedRoute>
              <AppLayout>
                <ProductDetails />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute role="admin">
              <AppLayout>
                <Settings />
              </AppLayout>
            </ProtectedRoute>
          }
        />


        {/* MUST BE LAST */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
