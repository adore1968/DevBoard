interface LoaderProps {
  message?: string;
}

function Loader({ message = "Cargando..." }: LoaderProps) {
  return (
    <div
      className="flex min-h-40 flex-col items-center justify-center gap-4"
      role="status"
      aria-live="polite"
    >
      <div className="relative flex h-11 w-11 items-center justify-center">
        <div className="absolute h-full w-full animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />

        <div className="h-2 w-2 rounded-full bg-blue-600" />
      </div>

      <p className="text-sm font-medium text-slate-500">{message}</p>
    </div>
  );
}

export default Loader;
