export interface MonthlyData {
  month: string;
  production: number; // kWh
}

export interface ComponentSpec {
  name: string;
  make: string;
  quantity: number;
  status: string;
}

export interface ProposalData {
  clientName: string;
  address: string;
  systemSize: number; // kW
  proposalDate: string;
  
  // Financials
  totalCost: number;
  subsidy: number;
  netCost: number;
  annualSavings: number;
  lifetimeSavings: number;
  paybackPeriod: number; // Years
  roi: number; // Percentage
  
  // Charts
  monthlyGeneration: MonthlyData[];
  
  // Environment
  co2Offset: number; // Tons
  treesPlanted: number;
  coalAvoided: number; // Tons

  // Tech Specs
  panels: ComponentSpec;
  inverter: ComponentSpec;
  structure: ComponentSpec;
}

export interface UserInput {
  clientName: string;
  email: string;
  phone: string;
  state: string;
  district: string;
  address?: string;
  monthlyBill: number;
  capacity: number;
  roofArea?: number;
}