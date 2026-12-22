export type WorkOrderType = "PREVENTIVE" | "CORRECTIVE" | "CALIBRATION";

export type WorkOrderPriority = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export type WorkOrderStatus =
  | "OPEN"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export interface WorkOrder {
  id: string;
  hospital_id: string;
  unit_id: string;
  provider_id: string | null;
  type: WorkOrderType;
  priority: WorkOrderPriority;
  status: WorkOrderStatus;
  reported_by: string | null;
  assigned_to: string | null;
  maintenance_period: string | null;
  description: string;
  resolution_notes: string | null;
  started_at: string | null;
  closed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface WorkOrderFilters {
  hospitalId?: string;
  unitId?: string;
  status?: WorkOrderStatus;
  priority?: WorkOrderPriority;
  type?: WorkOrderType;
  limit?: number;
  offset?: number;
}

export interface WorkOrderRow extends WorkOrder {
  unit: {
    inventory_code: string;
    floor: string | null;
    batch: {
      name: string;
    } | null;
  } | null;
  provider: {
    name: string;
  } | null;
  assignee: {
    full_name: string | null;
  } | null;
}
