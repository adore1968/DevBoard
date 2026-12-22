import { useEffect, useState } from "react";
import type { AdminUser } from "../types/user.types";
import {
  getUsers,
  updateUserRole as updateUserRoleRequest,
  deleteUser as deleteUserRequest,
} from "../api/user.api";

function useUsers() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch {
        setError("No se pudieron cargar los usuarios");
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  const updateUserRole = async (userId: string, role: "user" | "admin") => {
    const updatedUser = await updateUserRoleRequest(userId, role);

    setUsers((currentUsers) =>
      currentUsers.map((user) =>
        user.id === updatedUser.id ? updatedUser : user,
      ),
    );

    return updatedUser;
  };

  const removeUser = async (userId: string) => {
    await deleteUserRequest(userId);

    setUsers((currentUsers) =>
      currentUsers.filter((user) => user.id !== userId),
    );
  };

  return { users, loading, error, updateUserRole, removeUser };
}

export default useUsers;
