// src/app/(auth)/login/page.tsx
"use client";

import { useState } from "react";
import { ArrowRight, Mail, Lock } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const supabase = createClient();
  const router = useRouter();

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError("Credenciales incorrectas o usuario no autorizado.");
      setLoading(false);
      console.log(error.message);
      return;
    }

    setLoading(false);
    setEmail("");
    setPassword("");
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={handleLogin} className="space-y-4">
      <div className="space-y-2">
        <label className="block text-sm font-medium text-slate-700">
          Correo electrónico
        </label>
        <div className="relative">
          <Mail
            aria-hidden="true"
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 pl-9 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
            placeholder="tu@correo.com"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-slate-700">
          Contraseña
        </label>
        <div className="relative">
          <Lock
            aria-hidden="true"
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-background px-3 py-2 pl-9 focus:outline-none focus:ring-2 focus:ring-blue-600"
            placeholder="••••••••"
            required
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="flex items-center gap-2 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          <input
            type="checkbox"
            id="remember-me"
            className="h-6 w-4 shrink-0 rounded-md border border-input bg-background disabled:cursor-not-allowed disabled:opacity-50"
          />
          Recordarme en este equipo
        </label>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full flex gap-3 items-center justify-center py-2 px-4 bg-primary hover:bg-blue-700 text-white font-medium rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
        <ArrowRight className="h-5 w-5" />
      </button>
    </form>
  );
}
