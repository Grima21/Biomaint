import LoginForm from "./components/LoginForm";

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Iniciar Sesión
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Ingresa tus credenciales para acceder al sistema.
        </p>
      </div>
      <LoginForm />
    </div>
  );
}
