"use client";
import { AlertCircle, Wrench, Gauge } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  WorkOrderPriority,
  WorkOrderRow,
  WorkOrderStatus,
  WorkOrderType,
} from "@/feactures/work_orders/type";
interface workOrdenProps {
  workOrders: WorkOrderRow[];
}
export default function WorkOrden({ workOrders }: workOrdenProps) {
  const TYPE_CONFIG: Record<
    WorkOrderType,
    { label: string; icon: LucideIcon; className: string }
  > = {
    CORRECTIVE: {
      label: "Correctivo",
      icon: AlertCircle,
      className: "text-destructive",
    },
    PREVENTIVE: {
      label: "Preventivo",
      icon: Wrench,
      className: "text-warning",
    },
    CALIBRATION: {
      label: "Calibración",
      icon: Gauge,
      className: "text-primary",
    },
  };

  const PRIORITY_CONFIG: Record<
    WorkOrderPriority,
    { label: string; className: string }
  > = {
    CRITICAL: {
      label: "Crítica",
      className: "bg-destructive text-white",
    },
    HIGH: {
      label: "Alta",
      className: "bg-warning text-warning-foreground",
    },
    MEDIUM: {
      label: "Media",
      className: "bg-muted text-foreground",
    },
    LOW: {
      label: "Baja",
      className: "bg-card text-card-foreground border border-border",
    },
  };

  const STATUS_CONFIG: Record<
    WorkOrderStatus,
    { label: string; className: string }
  > = {
    OPEN: {
      label: "Abierta",
      className: "bg-success text-white",
    },
    IN_PROGRESS: {
      label: "En Progreso",
      className: "bg-warning text-white",
    },
    COMPLETED: {
      label: "Cerrada",
      className: "bg-green-600 text-white",
    },
    CANCELLED: {
      label: "Cancelada",
      className: "bg-muted text-muted-foreground",
    },
  };

  return (
    <section className="mt-4 w-full overflow-auto rounded-lg border border-border shadow-retool-sm box-shadow">
      <table className="w-full min-w-300 text-sm ">
        <thead className="py-12">
          <tr className="h-2 border border-border bg-muted/50 text-center text-card-foreground">
            <th className="whitesPace-nowrap px-4 py-3">OT</th>
            <th className="whitesPace-nowrap px-4 py-3">Equipo</th>
            <th className="whitesPace-nowrap px-4 py-3">Proveedor</th>
            <th className="whitesPace-nowrap px-4 py-3">Tipo</th>
            <th className="whitesPace-nowrap px-4 py-3">Prioridad</th>
            <th className="whitesPace-nowrap px-4 py-3">Estado</th>
            <th className="whitesPace-nowrap px-4 py-3">Asignado a</th>
            <th className="whitesPace-nowrap px-4 py-3">Creada</th>
          </tr>
        </thead>
        <tbody>
          {(workOrders ?? []).map((work) => {
            const typeMeta = TYPE_CONFIG[work.type];
            const priorityMeta = PRIORITY_CONFIG[work.priority];
            const statusMeta = STATUS_CONFIG[work.status];
            const TypeIcon = typeMeta.icon;

            const equipmentName =
              work.unit?.batch?.name ??
              work.unit?.inventory_code ??
              "Sin equipo";
            const locationName = work.unit?.floor ?? "—";
            const providerName = work.provider?.name ?? "Interno";
            const assigneeName = work.assignee?.full_name ?? "Sin asignar";
            const createdDate = work.created_at.slice(0, 10);

            return (
              <tr
                key={work.id}
                className="h-20 border-b border-border [&>td]:px-6"
              >
                <td className="align-middle">
                  <p className="font-medium">{work.id.slice(0, 8)}</p>
                </td>
                <td className="align-middle">
                  <div className="flex flex-col gap-1">
                    <span className="font-semibold">
                      {work.unit?.batch?.name}
                    </span>
                    <span className="text-left text-xs text-muted-foreground">
                      {locationName}
                    </span>
                  </div>
                </td>
                <td className="align-middle">
                  <p>{providerName}</p>
                </td>
                <td className="align-middle">
                  <div className="flex items-center gap-2">
                    <TypeIcon className={`h-4 w-4 ${typeMeta.className}`} />
                    <span>{typeMeta.label}</span>
                  </div>
                </td>
                <td className="align-middle">
                  <span
                    className={`inline-flex items-center whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold ${priorityMeta.className}`}
                  >
                    {priorityMeta.label}
                  </span>
                </td>
                <td className="align-middle">
                  <span
                    className={`inline-flex items-center whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold ${statusMeta.className}`}
                  >
                    {statusMeta.label}
                  </span>
                </td>
                <td className="align-middle">
                  <p className="font-medium">{assigneeName}</p>
                </td>
                <td className="align-middle">
                  <p>{createdDate}</p>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
