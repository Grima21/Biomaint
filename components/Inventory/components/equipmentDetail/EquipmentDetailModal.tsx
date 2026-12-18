import type { EquipmentUnitDetails, EquipmentBatchDetails } from "../../type";
import { UnitIdentification } from "./UnitIdentification";
import EquipmentLots from "./EquipmentLot";
import EquipmentDocs from "./EquipmentDocs";
import { Box, CalendarDays, Pen } from "lucide-react";
interface EquipmentDetailModalProps {
  unit: EquipmentUnitDetails;
  batch: EquipmentBatchDetails | null;
  onClose: () => void;
}

export default function EquipmentDetailModal({
  unit,
  batch,
  onClose,
}: EquipmentDetailModalProps) {
  const provider = batch
    ? Array.isArray(batch.providers)
      ? (batch.providers[0] ?? null)
      : batch.providers
    : null;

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
  const changeRisLevel = (risk_level?: string) => {
    switch (risk_level) {
      case "HIGH":
        return "Alto";
      case "MEDIUM":
        return "Medio";
      case "LOW":
        return "Bajo";
      default:
        return risk_level;
    }
  };
  const priorityStyles: Record<string, string> = {
    Alto: "bg-destructive text-white",
    Medio: "bg-warning text-white",
    Bajo: "bg-success text-white",
    "Fuera de servicio": "bg-destructive text-white",
    "En Mantenimiento": "bg-warning text-white",
    Operativo: "bg-success text-white",
  };

  return (
    <div className="fixed inset-x-3 top-1/2 z-50 flex lg:min-w-[850px] max-h-[90vh] max-h-[90dvh] w-[calc(100%-1.5rem)] -translate-y-1/2 flex-col gap-density-md overflow-hidden border bg-background p-0 text-foreground shadow-retool-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:left-1/2 sm:right-auto sm:w-full sm:max-w-lg sm:-translate-x-1/2 sm:gap-density-lg sm:p-0 rounded-lg">
      <div className="bg-primary/10 border-b  border-border">
        <div className="p-4 flex items-center gap-2">
          <div className="bg-primary/20 w-12 h-12 flex items-center justify-center rounded-lg">
            <Box className="w-6 h-6 text-primary " />
          </div>
          <div className="flex w-full items-start justify-between gap-6 p-2">
            <div className="flex flex-col">
              <div className="flex gap-2">
                <span className="tracking-tight  text-foreground font-semibold text-xl">
                  {unit.inventory_code}
                </span>
                <span
                  className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs leading-none font-medium ${priorityStyles[changeStatus(unit.status)]}`}
                >
                  {changeStatus(unit.status)}
                </span>
                <span
                  className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs leading-none font-medium ${priorityStyles[changeRisLevel(batch?.risk_level) ?? ""]}`}
                >
                  {changeRisLevel(batch?.risk_level)}
                </span>
              </div>
              <div className="flex gap-4 mt-1">
                <p className="text-muted-foreground text-sm ">{batch?.name}</p>
                <p className="text-muted-foreground text-sm ">{batch?.model}</p>
                <p className="text-muted-foreground text-sm ">
                  {batch?.batch_code}
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-center py-2 px-3 bg-background/80 border border-border rounded-lg flex flex-col ">
                <span className="text-muted-foreground tracking-wide uppercase font-medium text-[10px] ">
                  Ubicación
                </span>
                <span className="font-semibold text-xs mt-0.5 ">
                  {unit.floor}
                </span>
              </div>
              <div className="text-center py-2 px-3 bg-background/80 border border-border rounded-lg flex flex-col ">
                <span className="text-muted-foreground tracking-wide uppercase font-medium text-[10px] ">
                  Próx Calib.
                </span>
                <span className="font-semibold text-xs mt-0.5 ">
                  {unit.next_calibration}
                </span>
              </div>
              <div className="text-center py-2 px-3 bg-background/80 border border-border rounded-lg flex flex-col ">
                <span className="text-muted-foreground tracking-wide uppercase font-medium text-[10px] ">
                  Docs
                </span>
                <span className="font-semibold text-xs mt-0.5 ">6</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 overflow-y-auto gap-density-md p-4 lg:grid-cols-[minmax(0,1fr)_minmax(400px,0.55fr)]">
        <div className="flex min-w-0 flex-col gap-density-md">
          <UnitIdentification units={unit} />
          {batch && <EquipmentLots batches={batch} units={unit} />}
        </div>
        <div className="min-w-0">
          <EquipmentDocs />
        </div>
      </div>
      <footer className="border-t border-border p-4 flex justify-between items-center">
        <div className="flex gap-2">
          <CalendarDays className="w-4 h-4 text-muted-foreground" />
          <p className="text-xs text-muted-foreground">
            Ultima actualizacion de la ficha {unit.last_calibration}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="cursor-pointer  bg-card border border-border rounded-lg text-sm px-4 py-2 hover:bg-muted/50 transition-colors"
          >
            Cerras
          </button>
          <button className=" cursor-pointer bg-primary text-white px-4 py-2 rounded-lg text-sm flex gap-2 justify-center items-center hover:bg-primary/90 transition-colors">
            <Pen className="w-4 h-4" />
            Editar información
          </button>
        </div>
      </footer>
    </div>
  );
}
