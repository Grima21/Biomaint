import type { InventoryStats } from "./action";
import {
  Layers3,
  MonitorSmartphone,
  ShieldCheck,
  Wrench,
  CircleX,
} from "lucide-react";

interface KpisInventoryProps {
  stats: InventoryStats | null;
}
export default function KpisInventory({ stats }: KpisInventoryProps) {
  const inventoryStats = [
    {
      id: "group_Equipment",
      title: "Grupo de Equipos",
      value: stats?.totalBatches ?? 0,
      icon: Layers3,
    },
    {
      id: "units",
      title: "Unidades",
      value: stats?.totalUnits ?? 0,
      icon: MonitorSmartphone,
    },
    {
      id: "operational",
      title: "Operativos",
      value: stats?.operational ?? 0,
      icon: ShieldCheck,
      color: "text-success",
    },
    {
      id: "maintenance",
      title: "En Mantenimiento",
      value: stats?.maintenance ?? 0,
      icon: Wrench,
      color: "text-warning",
    },
    {
      id: "out-of-service",
      title: "F. de Servicio",
      value: stats?.outOfService ?? 0,
      icon: CircleX,
      color: "text-destructive",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3  lg:grid-cols-5 gap-density-sm">
      {inventoryStats.map((inventory) => {
        const Icon = inventory.icon;

        return (
          <div
            className="flex items-center gap-3 bg-card border border-border rounded-lg shadow-retool-lg px-4 py-3 mt-density-lg "
            key={inventory.id}
          >
            <Icon className={inventory.color ?? "text-gray-500"} />

            <div className="flex flex-col min-w-0">
              <span className="text-lg font-semibold leading-tight text-foreground">
                {inventory.value}
              </span>
              <span className="truncate text-xs text-muted-foreground">
                {inventory.title}
              </span>
            </div>
            <div />
          </div>
        );
      })}
    </div>
  );
}
