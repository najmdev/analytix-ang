import { Injectable } from '@angular/core';
import { Customer, SalesData, KpiCard, ProductPerformance, ReportRow, RegionData } from '../models';

@Injectable({ providedIn: 'root' })
export class DataService {

  getKpiCards(): KpiCard[] {
    return [
      { title: 'Total Revenue', value: '$1,284,750', change: 12.5, changeLabel: 'vs last month', icon: 'attach_money', color: '#3f51b5' },
      { title: 'Total Orders', value: '8,432', change: 8.2, changeLabel: 'vs last month', icon: 'shopping_cart', color: '#00bcd4' },
      { title: 'Active Customers', value: '3,891', change: 5.7, changeLabel: 'vs last month', icon: 'people', color: '#4caf50' },
      { title: 'Avg Order Value', value: '$152.37', change: -2.1, changeLabel: 'vs last month', icon: 'trending_up', color: '#ff9800' },
    ];
  }

  getMonthlySales(): SalesData[] {
    return [
      { month: 'Jan', revenue: 82400,  orders: 520,  customers: 210 },
      { month: 'Feb', revenue: 94200,  orders: 610,  customers: 245 },
      { month: 'Mar', revenue: 88700,  orders: 575,  customers: 230 },
      { month: 'Apr', revenue: 102300, orders: 680,  customers: 270 },
      { month: 'May', revenue: 116800, orders: 740,  customers: 295 },
      { month: 'Jun', revenue: 108500, orders: 700,  customers: 285 },
      { month: 'Jul', revenue: 124600, orders: 810,  customers: 320 },
      { month: 'Aug', revenue: 138200, orders: 895,  customers: 355 },
      { month: 'Sep', revenue: 131400, orders: 860,  customers: 340 },
      { month: 'Oct', revenue: 148700, orders: 940,  customers: 375 },
      { month: 'Nov', revenue: 162300, orders: 1050, customers: 410 },
      { month: 'Dec', revenue: 186350, orders: 1182, customers: 462 },
    ];
  }

  getCustomers(): Customer[] {
    const statuses: Array<Customer['status']> = ['active', 'inactive', 'pending', 'review'];
    const countries = ['United States', 'United Kingdom', 'Germany', 'France', 'Canada', 'Australia', 'Japan', 'Brazil'];
    const companies = ['TechNova Inc.', 'BlueWave Corp', 'Pinnacle Ltd', 'Summit Group', 'Vertex Solutions', 'Apex Digital', 'CoreBridge', 'NexGen Systems', 'Fusion Labs', 'Catalyst Co.', 'Orion Tech', 'Starfield Inc.'];
    const names = ['Alice Johnson', 'Bob Martinez', 'Carol White', 'David Kim', 'Emma Davis', 'Frank Wilson', 'Grace Lee', 'Henry Brown', 'Isabella Clark', 'Jack Robinson', 'Karen Young', 'Liam Hall', 'Mia Allen', 'Noah Wright', 'Olivia Scott', 'Paul Harris', 'Quinn Adams', 'Rachel Baker', 'Samuel Carter', 'Tanya Mitchell'];

    return names.map((name, i) => ({
      id: 1000 + i + 1,
      name,
      email: `${name.toLowerCase().replace(' ', '.')}@${companies[i % companies.length].toLowerCase().replace(/[^a-z]/g, '')}.com`,
      company: companies[i % companies.length],
      revenue: Math.round((Math.random() * 50000 + 5000) * 100) / 100,
      status: statuses[i % statuses.length],
      country: countries[i % countries.length],
      joinDate: new Date(2022 + Math.floor(i / 7), (i * 3) % 12, (i * 7 % 28) + 1),
      orders: Math.floor(Math.random() * 80 + 5),
    }));
  }

  getProductPerformance(): ProductPerformance[] {
    return [
      { product: 'Enterprise Suite',   sales: 1240, revenue: 496000, growth: 18.2, category: 'Software' },
      { product: 'Analytics Pro',      sales: 890,  revenue: 222500, growth: 24.5, category: 'Software' },
      { product: 'Cloud Storage 1TB',  sales: 2150, revenue: 107500, growth: 9.8,  category: 'Cloud' },
      { product: 'API Gateway',        sales: 680,  revenue: 136000, growth: 31.2, category: 'Cloud' },
      { product: 'Security Shield',    sales: 540,  revenue: 162000, growth: 15.6, category: 'Security' },
      { product: 'Mobile SDK',         sales: 1850, revenue: 92500,  growth: 42.1, category: 'SDK' },
      { product: 'CRM Integration',    sales: 320,  revenue: 96000,  growth: -3.2, category: 'Software' },
      { product: 'Data Warehouse',     sales: 180,  revenue: 144000, growth: 11.4, category: 'Cloud' },
    ];
  }

  getReports(): ReportRow[] {
    return [
      { period: 'Q1 2025', totalRevenue: 265300, totalOrders: 1705, avgOrderValue: 155.60, newCustomers: 685,  conversionRate: 3.2, growth: 8.4 },
      { period: 'Q2 2025', totalRevenue: 327600, totalOrders: 2120, avgOrderValue: 154.53, newCustomers: 850,  conversionRate: 3.6, growth: 11.2 },
      { period: 'Q3 2025', totalRevenue: 394200, totalOrders: 2465, avgOrderValue: 159.88, newCustomers: 1015, conversionRate: 3.9, growth: 14.8 },
      { period: 'Q4 2025', totalRevenue: 497350, totalOrders: 3172, avgOrderValue: 156.79, newCustomers: 1247, conversionRate: 4.1, growth: 18.3 },
      { period: 'Q1 2026', totalRevenue: 312400, totalOrders: 1980, avgOrderValue: 157.78, newCustomers: 742,  conversionRate: 4.4, growth: 17.8 },
    ];
  }

  getRegionData(): RegionData[] {
    return [
      { region: 'North America', revenue: 512400, share: 39.8, growth: 12.1 },
      { region: 'Europe',        revenue: 348600, share: 27.1, growth: 9.4  },
      { region: 'Asia Pacific',  revenue: 261200, share: 20.3, growth: 18.7 },
      { region: 'Latin America', revenue: 98500,  share: 7.7,  growth: 22.3 },
      { region: 'Middle East',   revenue: 63800,  share: 5.1,  growth: 15.6 },
    ];
  }

  getCategoryDistribution() {
    return {
      labels: ['Software', 'Cloud Services', 'Security', 'SDK & APIs', 'Support'],
      data: [38, 28, 16, 12, 6],
    };
  }
}
