"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/auth/login");
    router.refresh();
  };

  return (
    <button
      onClick={handleLogout}
      className="w-full relative flex  select-none items-center gap-density-sm rounded-sm px-density-sm py-density-xs text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disbale]:pointer-events-none hover:bg-accent cursor-pointer"
    >
      <LogOut className="h4 w-4" />
      Cerrar sesión
    </button>
  );
}
