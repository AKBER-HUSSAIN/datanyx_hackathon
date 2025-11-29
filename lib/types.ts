export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  vehicleType: "bike" | "ev" | "scooter" | "car";
  fuelCostPerKm: number;
  workingHoursPerWeek: number;
  taxSlab: "old" | "new";
}

export interface Platform {
  id: string;
  name: string;
  logo?: string;
  userId: string;
}

export interface Entry {
  id: string;
  type: "earning" | "expense";
  date: Date;
  time: string;
  platformId: string;
  amount: number;
  distance?: number;
  expenseType?: "fuel" | "service" | "repairs" | "penalties" | "tolls" | "tips" | "misc";
  notes?: string;
  receiptUrl?: string;
  userId: string;
}

export interface Forecast {
  next1Day: number;
  next7Days: number;
  next30Days: number;
  confidence: number;
  data: Array<{ date: Date; predicted: number; confidence: number }>;
}

