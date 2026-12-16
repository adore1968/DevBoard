import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Loader from "../components/Loader";

function GuestRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader message="Verificando sesión..." />;
  }
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

export default GuestRoute;
