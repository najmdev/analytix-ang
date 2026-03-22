export interface KpiCard {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: string;
  color: string;
}

export interface Customer {
  id: number;
  name: string;
  email: string;
  company: string;
  revenue: number;
  status: 'active' | 'inactive' | 'pending' | 'review';
  country: string;
  joinDate: Date;
  orders: number;
}

export interface SalesData {
  month: string;
  revenue: number;
  orders: number;
  customers: number;
}

export interface ProductPerformance {
  product: string;
  sales: number;
  revenue: number;
  growth: number;
  category: string;
}

export interface ReportRow {
  period: string;
  totalRevenue: number;
  totalOrders: number;
  avgOrderValue: number;
  newCustomers: number;
  conversionRate: number;
  growth: number;
}

export interface RegionData {
  region: string;
  revenue: number;
  share: number;
  growth: number;
}
