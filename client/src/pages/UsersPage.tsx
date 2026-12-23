import { useState } from "react";
import useUsers from "../hooks/useUsers";
import { useAuth } from "../hooks/useAuth";
import Loader from "../components/Loader";

function UsersPage() {
  const { users, loading, error, updateUserRole, removeUser } = useUsers();

  const { user: currentUser } = useAuth();

  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);
  const [deletingUserId, setDeletingUserId] = useState<string | null>(null);
  const [actionError, setActionError] = useState("");

  const handleRoleChange = async (userId: string, role: "user" | "admin") => {
    try {
      setUpdatingUserId(userId);
      setActionError("");

      await updateUserRole(userId, role);
    } catch {
      setActionError("No se pudo actualizar el rol del usuario.");
    } finally {
      setUpdatingUserId(null);
    }
  };

  const handleDeleteUser = async (userId: string, name: string) => {
    const confirmed = window.confirm(
      `¿Estás seguro de que querés eliminar a ${name}? Esta acción también eliminará sus proyectos y tareas.`,
    );

    if (!confirmed) return;

    try {
      setDeletingUserId(userId);
      setActionError("");

      await removeUser(userId);
    } catch {
      setActionError("No se pudo eliminar el usuario.");
    } finally {
      setDeletingUserId(null);
    }
  };

  const actionInProgress = updatingUserId !== null || deletingUserId !== null;

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Administración de usuarios
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Consultá y gestioná las cuentas registradas en DevBoard.
          </p>
        </div>

        {loading && (
          <div className="rounded-xl border border-slate-200 bg-white">
            <Loader message="Cargando usuarios..." />
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {actionError && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {actionError}
          </div>
        )}

        {!loading && !error && (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-6 py-4">
              <h2 className="font-semibold text-slate-900">
                Usuarios registrados
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {users.length} usuarios en total
              </p>
            </div>

            {users.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <p className="text-sm text-slate-500">
                  No hay usuarios registrados.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Usuario</th>
                      <th className="px-6 py-4 font-semibold">Email</th>
                      <th className="px-6 py-4 font-semibold">Rol</th>
                      <th className="px-6 py-4 font-semibold">
                        Fecha de registro
                      </th>
                      <th className="px-6 py-4 font-semibold">Acciones</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {users.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50">
                        <td className="px-6 py-4 font-medium text-slate-900">
                          {item.name || "Sin nombre"}
                          {item.id === currentUser?.id && (
                            <span className="ml-2 text-xs font-normal text-blue-600">
                              (Vos)
                            </span>
                          )}
                        </td>

                        <td className="px-6 py-4 text-slate-600">
                          {item.email}
                        </td>

                        <td className="px-6 py-4">
                          <select
                            value={item.role}
                            onChange={(event) =>
                              handleRoleChange(
                                item.id,
                                event.target.value as "user" | "admin",
                              )
                            }
                            disabled={
                              actionInProgress || item.id === currentUser?.id
                            }
                            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
                            aria-label={`Cambiar rol de ${item.name}`}
                          >
                            <option value="user">Usuario</option>
                            <option value="admin">Administrador</option>
                          </select>

                          {updatingUserId === item.id && (
                            <span className="ml-2 text-xs text-slate-500">
                              Guardando...
                            </span>
                          )}
                        </td>

                        <td className="px-6 py-4 text-slate-500">
                          {new Date(item.createdAt).toLocaleDateString("es-AR")}
                        </td>

                        <td className="px-6 py-4">
                          {item.id === currentUser?.id ? (
                            <span className="text-xs text-slate-400">
                              Tu cuenta
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                handleDeleteUser(
                                  item.id,
                                  item.name || item.email,
                                )
                              }
                              disabled={actionInProgress}
                              className="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {deletingUserId === item.id
                                ? "Eliminando..."
                                : "Eliminar"}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

export default UsersPage;
