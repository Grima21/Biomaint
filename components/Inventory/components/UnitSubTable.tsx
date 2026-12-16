"use client";

import { Eye, QrCode, CirclePlus } from "lucide-react";

export interface EquipmentUnit {
  id: string;
  batch_id: string;
  inventory_code: string;
  serial_number: string | null;
  floor: string | null;
  location_area: string | null;
  status: string;
  next_calibration: string | null;
}

interface UnitSubTableProps {
  units: EquipmentUnit[];
}
export default function UnitSubTable({ units }: UnitSubTableProps) {
  const changeStatus = (status: string) => {
    switch (status) {
      case "OPERATIONAL":
        return "Operativo";
      case "IN_MAINTENANCE":
        return "En Mantenimiento";
      case "OUT_OF_SERVICE":
        return "Fuera de Servicio";
      default:
        return status;
    }
  };
  const priorityStyles = {
    OPERATIONAL: "bg-success text-white",
    IN_MAINTENANCE: "bg-warning text-white",
    OUT_OF_SERVICE: "bg-destructive text-white",
  };
  return (
    <div>
      <table className="w-full min-w-[900px] h-full text-sm">
        <thead className="py-2">
          <tr className="h-2 border-y border-border bg-muted/50 text-center text-card-foreground">
            <th className="whitespace-nowrap px-4 py-3">N° Activo</th>
            <th className="whitespace-nowrap px-4 py-3"> N° de Serie</th>
            <th className="whitespace-nowrap px-4 py-3">Piso</th>
            <th className="whitespace-nowrap px-4 py-3">
              Ubicacion Especifica
            </th>
            <th className="whitespace-nowrap px-4 py-3">Estado de la unidad</th>
            <th className="whitespace-nowrap px-4 py-3">Próx. Calibración</th>
            <th className="pr-4 text-right text-xs">Acciones Rapidas</th>
          </tr>
        </thead>

        <tbody className="w-full min-w-[700px] h-full">
          {units.map((unit) => (
            <tr
              key={unit.id}
              className="border-b border-border transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"
            >
              <td className="align-middle p-density-xl text-center text-sm">
                {unit.inventory_code}
              </td>
              <td className="align-middle p-density-xl text-center text-sm text-muted-foreground">
                {unit.serial_number}
              </td>
              <td className="align-middle p-density-xl text-center text-sm">
                {unit.floor}
              </td>
              <td className="align-middle p-density-xl text-center text-sm text-muted-foreground">
                {unit.location_area}
              </td>
              <td className="align-middle p-density-xl text-center text-sm">
                <span
                  className={`inline-flex rounded-full px-2 py-1 ${priorityStyles[unit.status as keyof typeof priorityStyles] ?? "bg-muted text-muted-foreground"}`}
                >
                  {changeStatus(unit.status)}
                </span>
              </td>
              <td className="align-middle p-density-xl text-center text-sm text-muted-foreground">
                {unit.next_calibration}
              </td>
              <td className="pr-4 text-right text-xs">
                <div className="flex justify-end gap-2">
                  <button className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600">
                    <QrCode className="w-4 h-4" />
                  </button>
                  <button className="bg-gray-500 text-white px-2 py-1 rounded hover:bg-gray-600">
                    <CirclePlus className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
