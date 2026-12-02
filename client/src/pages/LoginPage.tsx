import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "../hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const loginSchema = z.object({
  email: z.email("Ingresa un email valido"),
  password: z.string().min(1, "La contraseña es obligatoria"),
});

type LoginFormData = z.infer<typeof loginSchema>;

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      setServerError("");

      await login(data.email, data.password);

      navigate("/dashboard");
    } catch {
      setServerError("Credenciales inválidas");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md space-y-4 rounded-xl bg-white p-8"
      >
        <h1 className="text-2xl font-bold">Iniciar sesión</h1>
        {serverError && <p className="text-sm text-red-500">{serverError}</p>}

        <div>
          <input
            {...register("email")}
            type="email"
            placeholder="Email"
            className="w-full rounded border p-3"
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div>
          <input
            {...register("password")}
            type="password"
            placeholder="Contraseña"
            className="w-full rounded border p-3"
          />
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded bg-blue-600 p-3 font-semibold text-white"
        >
          Ingresar
        </button>

        <p className="text-center text-sm text-gray-600">
          ¿No tenes una cuenta?{" "}
          <Link
            to="/register"
            className="font-semibold text-blue-600 hover:underline"
          >
            Crear cuenta
          </Link>
        </p>
      </form>
    </main>
  );
}

export default LoginPage;
