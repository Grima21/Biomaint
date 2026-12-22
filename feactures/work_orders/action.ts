"use server";

import { createClient } from "@/lib/supabase/server";
import type { WorkOrderFilters, WorkOrderRow } from "./type";

const ALLOWED_TYPES = ["PREVENTIVE", "CORRECTIVE", "CALIBRATION"] as const;
const ALLOWED_PRIORITIES = ["LOW", "MEDIUM", "HIGH", "CRITICAL"] as const;
const ALLOWED_STATUSES = [
  "OPEN",
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELLED",
] as const;

type GetWorkOrdersResult =
  | { success: true; orders: WorkOrderRow[] }
  | {
      success: false;
      message: string;
      orders: WorkOrderRow[];
    };

function firstRelation<T>(value: T | T[] | null | undefined): T | null {
  if (Array.isArray(value)) {
    return value[0] ?? null;
  }

  return value ?? null;
}

export async function getWorkOrders(
  filters: WorkOrderFilters = {},
): Promise<GetWorkOrdersResult> {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) {
    console.error("Error al verificar la sesión:", userError.message);

    return {
      success: false,
      message: "No se pudo verificar la sesión.",
      orders: [],
    };
  }

  if (!user) {
    return {
      success: false,
      message: "Usuario no autenticado.",
      orders: [],
    };
  }

  let query = supabase
    .from("work_orders")
    .select(
      `
        id,
        hospital_id,
        unit_id,
        provider_id,
        type,
        priority,
        status,
        reported_by,
        assigned_to,
        maintenance_period,
        description,
        resolution_notes,
        started_at,
        closed_at,
        created_at,
        updated_at,
        unit:equipment_units (
          inventory_code,
          floor,
          batch:equipment_batches (
            name
          )
        ),
        provider:providers!wo_provider_hospital_fk (
          name
        ),
        reporter:profiles!wo_reported_hospital_fk (
          full_name
        ),
        assignee:profiles!wo_assigned_hospital_fk (
          full_name
        )
      `,
    )
    .order("created_at", { ascending: false });

  if (filters.hospitalId) {
    query = query.eq("hospital_id", filters.hospitalId);
  }
  if (filters.unitId) {
    query = query.eq("unit_id", filters.unitId);
  }
  if (filters.status && ALLOWED_STATUSES.includes(filters.status)) {
    query = query.eq("status", filters.status);
  }
  if (filters.priority && ALLOWED_PRIORITIES.includes(filters.priority)) {
    query = query.eq("priority", filters.priority);
  }
  if (filters.type && ALLOWED_TYPES.includes(filters.type)) {
    query = query.eq("type", filters.type);
  }

  const limit = Math.min(Math.max(filters.limit ?? 20, 1), 100);
  const offset = Math.max(filters.offset ?? 0, 0);
  query = query.range(offset, offset + limit - 1);

  const { data, error } = await query;

  if (error) {
    console.error("Error al consultar órdenes de trabajo:", {
      userId: user.id,
      message: error.message,
    });

    return {
      success: false,
      message: "No se pudieron obtener las órdenes de trabajo.",
      orders: [],
    };
  }

  const orders: WorkOrderRow[] = (data ?? []).map((row) => {
    const unit = firstRelation(row.unit);

    return {
      ...row,
      unit: unit
        ? {
            ...unit,
            batch: firstRelation(unit.batch),
          }
        : null,
      provider: firstRelation(row.provider),
      assignee: firstRelation(row.assignee),
    };
  });

  return {
    success: true,
    orders,
  };
}
