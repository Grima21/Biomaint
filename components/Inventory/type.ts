export type RiskLevel = "HIGH" | "MEDIUM" | "LOW";

export type DistributionMode = "BY_QUANTITY" | "FROM_WAREHOUSE";

export interface BedAssignment {
  unit_number: number;
  bed: string;
}

export interface DistributionDestination {
  department_id: string;
  floor: string;
  location_area: string;
  roomm: string;
  quantity: number;
  beds: BedAssignment[];
}

export interface InventoryFormData {
  //datos del lote
  name: string;
  brand: string;
  model: string;
  provider_id: string | null;
  risk_level: RiskLevel;
  acquired_at: string;

  //datos de las unidades
  quantity: number;
  inventory_prefix: string;
  distribution_mode: DistributionMode;
  distribution: DistributionDestination[];
}

export interface EquipmentUnit {
  id: string;
  batch_id: string;
  inventory_code: string;
  serial_number: string | null;
  floor: string | null;
  location_area: string | null;
  room: string | null;
  bed: string | null;
  status: string;
  last_calibration: string | null;
  next_calibration: string | null;
  department_id: string | null;
}

export interface EquipmentBatchInput {
  name: string;
  brand: string;
  model: string;
  provider_id?: string | null;
  risk_level: RiskLevel;
  acquired_at: string;
  quantity: number;
}

export interface EquipmentProvider {
  id: string;
  name: string;
  contact_name: string | null;
  phone: string | null;
  email: string | null;
}

export interface EquipmentDepartment {
  id: string;
  name: string;
}

export interface EquipmentBatchDetails {
  id: string;
  batch_code: string;
  name: string;
  brand: string | null;
  model: string | null;
  risk_level: RiskLevel;
  acquired_at: string | null;
  provider_id: string | null;
  providers: EquipmentProvider | EquipmentProvider[] | null;
  quantity?: number;
}

export interface EquipmentUnitDetails extends EquipmentUnit {
  equipment_batches: EquipmentBatchDetails | EquipmentBatchDetails[] | null;
  hospital_department: EquipmentDepartment | EquipmentDepartment[] | null;
}

export type InventoryLot = {
  id: string;
  lotCode: string;
  equipment: {
    name: string;
    brand: string;
    model: string;
    priority: "Alto" | "Medio" | "Bajo";
  };
  supplier: string;
  quantity: number;
  locations: string[];
  status: {
    operational: number;
    maintenance: number;
    outOfService: number;
  };
};
