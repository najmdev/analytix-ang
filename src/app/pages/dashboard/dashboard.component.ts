import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData } from 'chart.js';
import { KpiCardComponent } from '../../shared/components/kpi-card/kpi-card.component';
import { DataService } from '../../shared/services/data.service';
import { KpiCard, SalesData } from '../../shared/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, BaseChartDirective, KpiCardComponent],
  template: `
    <div class="page-container">
      <!-- Page Header -->
      <div class="page-header">
        <div class="header-left">
          <h1>Dashboard Overview</h1>
          <p>Welcome back, John. Here's what's happening with your business today.</p>
        </div>
        <div class="header-actions">
          <div class="date-range">
            <span class="material-icons">calendar_today</span>
            <span>Last 12 Months</span>
            <span class="material-icons">expand_more</span>
          </div>
          <button class="btn-primary">
            <span class="material-icons">download</span>
            Export Report
          </button>
        </div>
      </div>

      <!-- KPI Grid -->
      <div class="kpi-grid">
        <app-kpi-card *ngFor="let card of kpiCards" [card]="card"></app-kpi-card>
      </div>

      <!-- Charts Row 1 -->
      <div class="charts-row">
        <!-- Revenue Chart -->
        <div class="chart-card wide">
          <div class="chart-header">
            <div>
              <h3>Revenue Overview</h3>
              <p>Monthly revenue trend for the current year</p>
            </div>
            <div class="chart-legend">
              <span class="legend-dot blue"></span>Revenue
              <span class="legend-dot teal" style="margin-left:12px"></span>Orders
            </div>
          </div>
          <div class="chart-body">
            <canvas baseChart
              [data]="revenueChartData"
              [options]="revenueChartOptions"
              [type]="'bar'">
            </canvas>
          </div>
        </div>

        <!-- Donut Chart -->
        <div class="chart-card narrow">
          <div class="chart-header">
            <div>
              <h3>Revenue by Category</h3>
              <p>Distribution this year</p>
            </div>
          </div>
          <div class="chart-body donut-body">
            <canvas baseChart
              [data]="donutChartData"
              [options]="donutChartOptions"
              [type]="'doughnut'">
            </canvas>
          </div>
          <div class="donut-legend">
            <div class="donut-legend-item" *ngFor="let item of donutLegend">
              <span class="dot" [style.background]="item.color"></span>
              <span class="label">{{ item.label }}</span>
              <span class="value">{{ item.value }}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Charts Row 2 -->
      <div class="charts-row">
        <!-- Line Chart -->
        <div class="chart-card medium">
          <div class="chart-header">
            <div>
              <h3>Customer Growth</h3>
              <p>New customers acquired per month</p>
            </div>
          </div>
          <div class="chart-body">
            <canvas baseChart
              [data]="customerChartData"
              [options]="customerChartOptions"
              [type]="'line'">
            </canvas>
          </div>
        </div>

        <!-- Top months -->
        <div class="chart-card medium">
          <div class="chart-header">
            <div><h3>Top Revenue Months</h3><p>Highest performing months</p></div>
          </div>
          <div class="top-months">
            <div class="month-row" *ngFor="let m of topMonths">
              <div class="month-info">
                <span class="month-name">{{ m.month }} 2024</span>
                <span class="month-revenue">{{ m.revenue | currency }}</span>
              </div>
              <div class="month-bar-bg">
                <div class="month-bar" [style.width]="m.pct + '%'" [style.background]="m.color"></div>
              </div>
            </div>
          </div>

          <div class="summary-grid">
            <div class="summary-item" *ngFor="let s of summaryStats">
              <span class="s-label">{{ s.label }}</span>
              <span class="s-value" [style.color]="s.color">{{ s.value }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      flex-wrap: wrap;
      gap: 16px;
      margin-bottom: 28px;
    }

    .header-actions {
      display: flex;
      gap: 12px;
      align-items: center;
    }

    .date-range {
      display: flex;
      align-items: center;
      gap: 6px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 8px 14px;
      font-size: 14px;
      color: var(--text-secondary);
      cursor: pointer;
      transition: border-color 0.15s;

      &:hover { border-color: var(--primary); }

      .material-icons { font-size: 16px; }
    }

    .btn-primary {
      display: flex;
      align-items: center;
      gap: 6px;
      background: var(--primary);
      color: #fff;
      border: none;
      border-radius: 10px;
      padding: 8px 16px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.15s;
      font-family: 'Inter', sans-serif;

      &:hover { background: var(--primary-dark); }

      .material-icons { font-size: 16px; }
    }

    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-bottom: 24px;
    }

    .charts-row {
      display: flex;
      gap: 16px;
      margin-bottom: 24px;
      flex-wrap: wrap;
    }

    .chart-card {
      background: var(--bg-card);
      border-radius: var(--radius);
      border: 1px solid var(--border);
      box-shadow: var(--shadow-sm);
      padding: 20px 24px;
      flex: 1;
      min-width: 280px;

      &.wide   { flex: 2.5; }
      &.narrow { flex: 1; max-width: 340px; }
      &.medium { flex: 1; }
    }

    .chart-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 20px;

      h3 {
        font-size: 16px;
        font-weight: 600;
        color: var(--text-primary);
        margin-bottom: 3px;
      }

      p {
        font-size: 12px;
        color: var(--text-secondary);
      }
    }

    .chart-legend {
      display: flex;
      align-items: center;
      font-size: 13px;
      color: var(--text-secondary);
    }

    .legend-dot {
      display: inline-block;
      width: 10px; height: 10px;
      border-radius: 50%;
      margin-right: 6px;

      &.blue { background: #3f51b5; }
      &.teal { background: #00bcd4; }
    }

    .chart-body {
      height: 220px;
      position: relative;
    }

    .donut-body {
      height: 180px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .donut-legend {
      margin-top: 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .donut-legend-item {
      display: flex;
      align-items: center;
      gap: 8px;

      .dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
      .label { font-size: 13px; color: var(--text-secondary); flex: 1; }
      .value { font-size: 13px; font-weight: 600; color: var(--text-primary); }
    }

    .top-months {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-bottom: 20px;
    }

    .month-info {
      display: flex;
      justify-content: space-between;
      margin-bottom: 5px;
    }

    .month-name  { font-size: 13px; color: var(--text-secondary); }
    .month-revenue { font-size: 13px; font-weight: 600; color: var(--text-primary); }

    .month-bar-bg {
      height: 6px;
      background: var(--bg-main);
      border-radius: 3px;
      overflow: hidden;
    }

    .month-bar {
      height: 100%;
      border-radius: 3px;
      transition: width 0.6s ease;
    }

    .summary-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      padding-top: 16px;
      border-top: 1px solid var(--border);
    }

    .summary-item {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .s-label { font-size: 11px; color: var(--text-secondary); font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px; }
    .s-value { font-size: 18px; font-weight: 700; }
  `]
})
export class DashboardComponent implements OnInit {
  kpiCards: KpiCard[] = [];
  salesData: SalesData[] = [];

  revenueChartData: ChartData<'bar'> = { labels: [], datasets: [] };
  revenueChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e2a4a',
        titleFont: { family: 'Inter', size: 12 },
        bodyFont: { family: 'Inter', size: 11 },
        padding: 10,
        cornerRadius: 8,
      }
    },
    scales: {
      x: { grid: { display: false }, border: { display: false } },
      y: {
        grid: { color: '#f0f0f4' },
        border: { display: false },
        ticks: { callback: (v) => '$' + Number(v).toLocaleString() }
      }
    }
  };

  donutChartData: ChartData<'doughnut'> = { labels: [], datasets: [] };
  donutChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e2a4a',
        callbacks: { label: (c) => ` ${c.label}: ${c.parsed}%` }
      }
    }
  };

  donutLegend: { label: string; value: number; color: string }[] = [];

  customerChartData: ChartData<'line'> = { labels: [], datasets: [] };
  customerChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, border: { display: false } },
      y: { grid: { color: '#f0f0f4' }, border: { display: false } }
    },
    elements: { point: { radius: 4, hoverRadius: 6 } }
  };

  topMonths: { month: string; revenue: number; pct: number; color: string }[] = [];
  summaryStats: { label: string; value: string; color: string }[] = [];

  constructor(private dataSvc: DataService) {}

  ngOnInit() {
    this.kpiCards = this.dataSvc.getKpiCards();
    this.salesData = this.dataSvc.getMonthlySales();
    this.buildCharts();
  }

  private buildCharts() {
    const months = this.salesData.map(d => d.month);
    const revenues = this.salesData.map(d => d.revenue);
    const orders = this.salesData.map(d => d.orders * 100);

    this.revenueChartData = {
      labels: months,
      datasets: [
        {
          label: 'Revenue',
          data: revenues,
          backgroundColor: 'rgba(63,81,181,0.85)',
          borderRadius: 6,
          borderSkipped: false,
        },
        {
          label: 'Orders (×100)',
          data: orders,
          backgroundColor: 'rgba(0,188,212,0.7)',
          borderRadius: 6,
          borderSkipped: false,
        }
      ]
    };

    const cat = this.dataSvc.getCategoryDistribution();
    const colors = ['#3f51b5', '#00bcd4', '#4caf50', '#ff9800', '#9c27b0'];
    this.donutChartData = {
      labels: cat.labels,
      datasets: [{ data: cat.data, backgroundColor: colors, borderWidth: 0, hoverOffset: 6 }]
    };
    this.donutLegend = cat.labels.map((l, i) => ({ label: l, value: cat.data[i], color: colors[i] }));

    this.customerChartData = {
      labels: months,
      datasets: [{
        label: 'New Customers',
        data: this.salesData.map(d => d.customers),
        borderColor: '#4caf50',
        backgroundColor: 'rgba(76,175,80,0.12)',
        borderWidth: 2.5,
        fill: true,
        tension: 0.4,
      }]
    };

    const sorted = [...this.salesData].sort((a, b) => b.revenue - a.revenue).slice(0, 4);
    const maxRev = sorted[0].revenue;
    const barColors = ['#3f51b5', '#00bcd4', '#4caf50', '#ff9800'];
    this.topMonths = sorted.map((m, i) => ({
      month: m.month,
      revenue: m.revenue,
      pct: Math.round((m.revenue / maxRev) * 100),
      color: barColors[i]
    }));

    const totalRev = revenues.reduce((a, b) => a + b, 0);
    const totalOrders = this.salesData.reduce((a, b) => a + b.orders, 0);
    const totalCust = this.salesData.reduce((a, b) => a + b.customers, 0);
    const avgOrder = totalRev / totalOrders;

    this.summaryStats = [
      { label: 'Total Revenue',  value: '$' + (totalRev / 1000).toFixed(0) + 'K',  color: '#3f51b5' },
      { label: 'Total Orders',   value: totalOrders.toLocaleString(),               color: '#00bcd4' },
      { label: 'New Customers',  value: totalCust.toLocaleString(),                 color: '#4caf50' },
      { label: 'Avg Order',      value: '$' + avgOrder.toFixed(2),                  color: '#ff9800' },
    ];
  }
}
