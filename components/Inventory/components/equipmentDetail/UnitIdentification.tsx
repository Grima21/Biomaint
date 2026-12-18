import type { EquipmentUnit } from "../../type";
import { ScanLine } from "lucide-react";
interface UnitIdentificationProps {
  units: EquipmentUnit;
}

export function UnitIdentification({ units }: UnitIdentificationProps) {
  return (
    <div className="shadow-retool-sm p-4 bg-card border border-border rounded-xl ">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-7 h-7 flex items-center justify-center bg-primary/10">
          <ScanLine className="w-4 h-4 text-primary" />
        </div>
        <h3 className="text-sm font-semibold text-foreground">
          Identificación de la Unidad
        </h3>
      </div>
      {/*  */}
      <div className="space-y-3 p-4 bg-muted/40 border border-border rounded-lg grid grid-cols-2 gap-y-3 gap-x-4">
        <div>
          <span className="text-muted-foreground tracking-wide uppercase font-medium text-[10px]">
            N.º de activo
          </span>
          <p className="text-foreground font-medium text-sm font-mono truncate ">
            {units.inventory_code}
          </p>
        </div>
        <div>
          <span className="text-muted-foreground tracking-wide uppercase font-medium text-[10px]">
            N.º de serie
          </span>
          <p className="text-foreground font-medium text-sm font-mono truncate ">
            {units.serial_number ?? "No registrado"}
          </p>
        </div>
        <div>
          <span className="text-muted-foreground tracking-wide uppercase font-medium text-[10px]">
            Prox. Calibracion
          </span>
          <p className="text-foreground font-medium text-sm font-mono truncate ">
            {units.next_calibration ?? "No programada"}
          </p>
        </div>
        <div>
          <span className="text-muted-foreground tracking-wide uppercase font-medium text-[10px]">
            Piso
          </span>
          <p className="text-foreground font-medium text-sm font-mono truncate ">
            {units.floor}
          </p>
        </div>
        <div>
          <span className="text-muted-foreground tracking-wide uppercase font-medium text-[10px]">
            Ubicacion especifica
          </span>
          <p className="text-foreground font-medium text-sm font-mono truncate ">
            {units.location_area}
          </p>
        </div>
      </div>
    </div>
  );
}
