"use client";

import type { EquipmentBatchDetails, EquipmentUnit } from "../../type";
import { Building2 } from "lucide-react";
interface EquipmentLotProps {
  batches: EquipmentBatchDetails;
  units: EquipmentUnit;
}
export default function EquipmentLots({ batches, units }: EquipmentLotProps) {
  return (
    <div className="shadow-retool-sm p-4 bg-card border border-border rounded-xl ">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-7 h-7 flex items-center justify-center bg-primary/10">
          <Building2 className="w-4 h-4 text-primary" />
        </div>
        <h3 className="text-sm font-semibold text-foreground">
          Lote de Procedencia
        </h3>
        <span className="ml-auto text-right text-muted-foreground tracking-wide uppercase font-medium text-[10px]">{`${batches.quantity ?? "0"} unidades `}</span>
      </div>

      <div className="space-y-3 p-4 bg-muted/40 border border-border rounded-lg grid grid-cols-2 gap-y-3 gap-x-4">
        <div>
          <span className="text-muted-foreground tracking-wide uppercase font-medium text-[10px]">
            Equipo
          </span>
          <p className="text-foreground font-medium text-sm font-mono truncate ">
            {batches.name}
          </p>
        </div>
        <div>
          <span className="text-muted-foreground tracking-wide uppercase font-medium text-[10px]">
            Marca
          </span>
          <p className="text-foreground font-medium text-sm font-mono truncate ">
            {batches.brand}
          </p>
        </div>
        <div>
          <span className="text-muted-foreground tracking-wide uppercase font-medium text-[10px]">
            Modelo
          </span>
          <p className="text-foreground font-medium text-sm font-mono truncate ">
            {batches.model}
          </p>
        </div>
        <div>
          <span className="text-muted-foreground tracking-wide uppercase font-medium text-[10px]">
            Proveedor
          </span>
          <p className="text-foreground font-medium text-sm font-mono truncate ">
            Electro Medical
          </p>
        </div>
        <div>
          <span className="text-muted-foreground tracking-wide uppercase font-medium text-[10px]">
            Fecha de Adquisición
          </span>
          <p className="text-foreground font-medium text-sm font-mono truncate ">
            {batches.acquired_at}
          </p>
        </div>
        <div>
          <span className="text-muted-foreground tracking-wide uppercase font-medium text-[10px]">
            Unidades Operativas
          </span>
          <p className="text-foreground font-medium text-sm font-mono truncate ">
            {batches.quantity ?? "0"}
          </p>
        </div>
      </div>
    </div>
  );
}
