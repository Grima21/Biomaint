"use server";

import { createClient } from "@/lib/supabase/server";
import type { RiskLevel, InventoryLot, EquipmentBatchInput } from "./type";

export interface InventoryStats {
  totalUnits: number;
  operational: number;
  maintenance: number;
  outOfService: number;
  totalBatches: number;
}

export async function equipmentBatches(data: EquipmentBatchInput) {
  const supabase = await createClient();

  // 1. Comprobar usuario autenticado
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return {
      success: false,
      message: "Usuario no autenticado",
    };
  }

  // 2. Validar datos básicos
  const name = data.name.trim();

  if (!name) {
    return {
      success: false,
      message: "El nombre del equipo es obligatorio.",
    };
  }

  const validRiskLevels: RiskLevel[] = ["HIGH", "MEDIUM", "LOW"];

  if (!validRiskLevels.includes(data.risk_level)) {
    return {
      success: false,
      message: "El nivel de riesgo no es válido.",
    };
  }

  if (
    !Number.isInteger(data.quantity) ||
    data.quantity < 1 ||
    data.quantity > 1000
  ) {
    return {
      success: false,
      message: "La cantidad debe estar entre 1 y 1000.",
    };
  }

  // 3. Registrar lote y generar unidades mediante RPC
  const { data: result, error: rpcError } = await supabase.rpc(
    "create_equipment_batch_with_units",
    {
      p_name: name,
      p_brand: data.brand.trim() || null,
      p_model: data.model.trim() || null,
      p_provider_id: data.provider_id || null,
      p_risk_level: data.risk_level,
      p_acquired_at: data.acquired_at || null,
      p_quantity: data.quantity,
    },
  );

  if (rpcError) {
    console.error("Error al registrar lote:", rpcError.message);

    return {
      success: false,
      message: "No se pudo registrar el lote.",
      error: rpcError.message,
    };
  }

  // 4. Devolver resultado
  return {
    success: true,
    message: "Lote y unidades registrados correctamente.",
    batchId: result.batch_id,
    batchCode: result.batch_code,
    unitsCreated: result.units_created,
  };
}

export async function getInventoryLots() {
  const supabase = await createClient();

  // 1. Obtener los lotes
  const { data: batches, error: batchesError } = await supabase
    .from("equipment_batches")
    .select(
      `
      id,
      batch_code,
      name,
      brand,
      model,
      risk_level,
      provider_id
    `,
    )
    .order("created_at", { ascending: false });

  if (batchesError) {
    console.error("Error al consultar lotes:", batchesError.message);

    return {
      success: false,
      message: "No se pudieron obtener los lotes.",
      lots: [] as InventoryLot[],
    };
  }

  // Si no existen lotes, devolvemos una lista vacía
  if (!batches || batches.length === 0) {
    return {
      success: true,
      lots: [] as InventoryLot[],
    };
  }

  // 2. Obtener las unidades pertenecientes a esos lotes
  const batchIds = batches.map((batch) => batch.id);

  const { data: units, error: unitsError } = await supabase
    .from("equipment_units")
    .select("batch_id, status, floor, location_area, room, bed")
    .in("batch_id", batchIds);

  if (unitsError) {
    console.error("Error al consultar unidades:", unitsError.message);

    return {
      success: false,
      message: "No se pudieron obtener las unidades.",
      lots: [] as InventoryLot[],
    };
  }

  // 3. Obtener los proveedores
  const providerIds = [
    ...new Set(
      batches
        .map((batch) => batch.provider_id)
        .filter((id): id is string => id !== null),
    ),
  ];

  const { data: providers, error: providersError } =
    providerIds.length > 0
      ? await supabase
          .from("providers")
          .select("id, name")
          .in("id", providerIds)
      : { data: [], error: null };

  if (providersError) {
    console.error("Error al consultar proveedores:", providersError.message);

    return {
      success: false,
      message: "No se pudieron obtener los proveedores.",
      lots: [] as InventoryLot[],
    };
  }

  // 4. Preparar los datos para la interfaz
  const lots: InventoryLot[] = batches.map((batch) => {
    const batchUnits = units.filter((unit) => unit.batch_id === batch.id);

    const provider = providers.find(
      (provider) => provider.id === batch.provider_id,
    );

    const locations = [
      ...new Set(
        batchUnits
          .map((unit) =>
            [unit.floor, unit.location_area, unit.room, unit.bed]
              .filter(Boolean)
              .join(" / "),
          )
          .filter(Boolean),
      ),
    ];

    return {
      id: batch.id,
      lotCode: batch.batch_code,
      equipment: {
        name: batch.name,
        brand: batch.brand ?? "",
        model: batch.model ?? "",
        priority:
          batch.risk_level === "HIGH"
            ? "Alto"
            : batch.risk_level === "LOW"
              ? "Bajo"
              : "Medio",
      },
      supplier: provider?.name ?? "Sin proveedor",
      quantity: batchUnits.length,
      locations,
      status: {
        operational: batchUnits.filter((unit) => unit.status === "OPERATIONAL")
          .length,
        maintenance: batchUnits.filter(
          (unit) => unit.status === "IN_MAINTENANCE",
        ).length,
        outOfService: batchUnits.filter(
          (unit) => unit.status === "OUT_OF_SERVICE",
        ).length,
      },
    };
  });

  return {
    success: true,
    lots,
  };
}

export async function getEquipmentUnits(batchId: string) {
  const supabase = await createClient();

  const { data: units, error: unitsError } = await supabase
    .from("equipment_units")
    .select(
      `
  id,
  batch_id,
  inventory_code,
  serial_number,
  floor,
  location_area,
  status,
  last_calibration,
  next_calibration,
 room,
      bed,
      department_id,
      equipment_batches!units_batch_hospital_fk (
        id,
        batch_code,
        name,
        brand,
        model,
        risk_level,
        acquired_at,
        provider_id,
        
        providers!batches_provider_hospital_fk (
          id,
          name,
          contact_name,
          phone,
          email
        )
      ),
      hospital_department!units_department_hospital_fk (
        id,
        name
      ) 
`,
    )
    .eq("batch_id", batchId)
    .order("inventory_code", { ascending: true });

  if (unitsError) {
    console.error("Error al consultar las unidades:", unitsError.message);

    return {
      success: false,
      message: "No se pudieron obtener las unidades.",
      units: [],
    };
  }
  return {
    success: true,
    units,
  };
}

export async function getInventoryStats() {
  const supabase = await createClient();

  const [totalUnits, operational, maintenance, outOfService, totalBatches] =
    await Promise.all([
      supabase
        .from("equipment_units")
        .select("*", { count: "exact", head: true }),

      supabase
        .from("equipment_units")
        .select("*", { count: "exact", head: true })
        .eq("status", "OPERATIONAL"),

      supabase
        .from("equipment_units")
        .select("*", { count: "exact", head: true })
        .eq("status", "IN_MAINTENANCE"),

      supabase
        .from("equipment_units")
        .select("*", { count: "exact", head: true })
        .eq("status", "OUT_OF_SERVICE"),

      supabase
        .from("equipment_batches")
        .select("*", { count: "exact", head: true }),
    ]);
  console.log("RESULTADO KPIS:", {
    totalUnits,
    operational,
    maintenance,
    outOfService,
    totalBatches,
  });
  const errors = [
    totalUnits.error,
    operational.error,
    maintenance.error,
    outOfService.error,
    totalBatches.error,
  ];

  if (errors.some((error) => error !== null)) {
    console.error(
      "Error al consultar los KPIs:",
      errors.find((error) => error !== null)?.message,
    );

    return {
      success: false,
      message: "No se pudieron obtener los indicadores.",
      stats: null,
    };
  }

  const stats: InventoryStats = {
    totalUnits: totalUnits.count ?? 0,
    operational: operational.count ?? 0,
    maintenance: maintenance.count ?? 0,
    outOfService: outOfService.count ?? 0,
    totalBatches: totalBatches.count ?? 0,
  };
  console.log("STATS FINALES:", stats);
  return {
    success: true,
    stats,
  };
}
