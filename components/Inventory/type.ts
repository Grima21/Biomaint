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
