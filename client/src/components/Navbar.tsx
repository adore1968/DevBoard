import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "bg-blue-100 text-blue-700"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch {
      console.error("No se pudo cerrar la sesión");
    }
  };

  return (
    <header className="border-b border-slate-200 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        {/* Logo */}
        <button
          onClick={() => navigate("/dashboard")}
          className="w-fit cursor-pointer text-xl font-bold tracking-tight text-slate-900"
        >
          Dev<span className="text-blue-600">Board</span>
        </button>

        {/* Navegación */}
        <div className="flex flex-wrap items-center gap-2">
          <NavLink to="/dashboard" className={getNavLinkClass}>
            Dashboard
          </NavLink>

          <NavLink to="/projects" className={getNavLinkClass}>
            Proyectos
          </NavLink>

          {user?.role === "admin" && (
            <NavLink to="/users" className={getNavLinkClass}>
              Usuarios
            </NavLink>
          )}
        </div>

        {/* Usuario y sesión */}
        <div className="flex items-center justify-between gap-4">
          <div className="text-left md:text-right">
            <p className="text-sm font-semibold text-slate-900">{user?.name}</p>

            <p className="text-xs capitalize text-slate-500">
              {user?.role === "admin" ? "Administrador" : "Usuario"}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="cursor-pointer rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-100"
          >
            Cerrar sesión
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
