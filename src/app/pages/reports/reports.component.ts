import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { DataService } from '../../shared/services/data.service';
import { ReportRow } from '../../shared/models';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, MatTableModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Reports</h1>
          <p>Quarterly business performance summaries and exports</p>
        </div>
        <div class="action-group">
          <button class="btn-outline">
            <span class="material-icons">filter_list</span>
            Filter
          </button>
          <button class="btn-primary">
            <span class="material-icons">download</span>
            Export All
          </button>
        </div>
      </div>

      <!-- Report type selector -->
      <div class="report-types">
        <div class="rt-card" *ngFor="let rt of reportTypes" [class.selected]="selectedReport === rt.id" (click)="selectedReport = rt.id">
          <span class="material-icons rt-icon" [style.color]="rt.color">{{ rt.icon }}</span>
          <div>
            <p class="rt-title">{{ rt.title }}</p>
            <p class="rt-subtitle">{{ rt.subtitle }}</p>
          </div>
        </div>
      </div>

      <!-- Summary banner -->
      <div class="summary-banner">
        <div class="sb-item" *ngFor="let s of summaryBanner">
          <span class="material-icons sb-icon" [style.color]="s.color">{{ s.icon }}</span>
          <div>
            <p class="sb-value">{{ s.value }}</p>
            <p class="sb-label">{{ s.label }}</p>
          </div>
          <div class="sb-change" [class.up]="s.up" [class.down]="!s.up">
            <span class="material-icons">{{ s.up ? 'arrow_upward' : 'arrow_downward' }}</span>
            {{ s.change }}%
          </div>
        </div>
      </div>

      <!-- Quarterly Table -->
      <div class="report-card">
        <div class="rc-header">
          <div>
            <h3>Quarterly Performance Report</h3>
            <p>All figures in USD — updated March 2026</p>
          </div>
          <div class="rc-actions">
            <button class="btn-sm">
              <span class="material-icons">print</span>
              Print
            </button>
            <button class="btn-sm">
              <span class="material-icons">share</span>
              Share
            </button>
            <button class="btn-sm primary">
              <span class="material-icons">download</span>
              CSV
            </button>
          </div>
        </div>

        <table class="report-table">
          <thead>
            <tr>
              <th>Period</th>
              <th>Total Revenue</th>
              <th>Orders</th>
              <th>Avg Order Value</th>
              <th>New Customers</th>
              <th>Conv. Rate</th>
              <th>QoQ Growth</th>
              <th>Trend</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let row of reports; let i = index" class="report-row">
              <td>
                <div class="period-cell">
                  <span class="period-dot" [style.background]="periodColors[i]"></span>
                  {{ row.period }}
                </div>
              </td>
              <td class="val-col">{{ row.totalRevenue | currency:'USD':'symbol':'1.0-0' }}</td>
              <td class="val-col">{{ row.totalOrders | number }}</td>
              <td class="val-col">{{ row.avgOrderValue | currency }}</td>
              <td class="val-col">{{ row.newCustomers | number }}</td>
              <td class="val-col">{{ row.conversionRate }}%</td>
              <td>
                <span class="growth-badge" [class.up]="row.growth > 0" [class.down]="row.growth < 0">
                  <span class="material-icons">{{ row.growth >= 0 ? 'arrow_upward' : 'arrow_downward' }}</span>
                  {{ row.growth }}%
                </span>
              </td>
              <td>
                <div class="spark-bar">
                  <div class="spark-fill" [style.width]="getBarWidth(row.totalRevenue) + '%'" [style.background]="periodColors[i]"></div>
                </div>
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr class="totals-row">
              <td><strong>Total / Avg</strong></td>
              <td class="val-col"><strong>{{ totalRevenue | currency:'USD':'symbol':'1.0-0' }}</strong></td>
              <td class="val-col"><strong>{{ totalOrders | number }}</strong></td>
              <td class="val-col"><strong>{{ avgOrder | currency }}</strong></td>
              <td class="val-col"><strong>{{ totalCustomers | number }}</strong></td>
              <td class="val-col"><strong>{{ avgConversion }}%</strong></td>
              <td colspan="2"></td>
            </tr>
          </tfoot>
        </table>
      </div>

      <!-- Download options -->
      <div class="download-grid">
        <div class="dl-card" *ngFor="let dl of downloadOptions">
          <div class="dl-icon" [style.background]="dl.color + '15'" [style.color]="dl.color">
            <span class="material-icons">{{ dl.icon }}</span>
          </div>
          <div class="dl-info">
            <p class="dl-title">{{ dl.title }}</p>
            <p class="dl-desc">{{ dl.desc }}</p>
          </div>
          <button class="dl-btn">
            <span class="material-icons">download</span>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
    }

    .action-group { display: flex; gap: 10px; }

    .btn-outline, .btn-primary {
      display: flex;
      align-items: center;
      gap: 6px;
      border-radius: 10px;
      padding: 9px 16px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      font-family: 'Inter', sans-serif;
      transition: all 0.15s;
      .material-icons { font-size: 16px; }
    }

    .btn-outline {
      background: var(--bg-card);
      border: 1px solid var(--border);
      color: var(--text-secondary);
      &:hover { border-color: var(--primary); color: var(--primary); }
    }

    .btn-primary {
      background: var(--primary);
      border: 1px solid transparent;
      color: #fff;
      &:hover { background: var(--primary-dark); }
    }

    .report-types {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      margin-bottom: 20px;

      @media (max-width: 900px) { grid-template-columns: repeat(2, 1fr); }
    }

    .rt-card {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px;
      background: var(--bg-card);
      border: 2px solid var(--border);
      border-radius: var(--radius);
      cursor: pointer;
      transition: all 0.15s;

      &:hover { border-color: #a5b4fc; }
      &.selected { border-color: var(--primary); background: var(--primary-light); }

      .rt-icon { font-size: 24px; }
      .rt-title { font-size: 13px; font-weight: 600; color: var(--text-primary); }
      .rt-subtitle { font-size: 11px; color: var(--text-secondary); }
    }

    .summary-banner {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 0;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      margin-bottom: 20px;
      overflow: hidden;

      @media (max-width: 900px) { grid-template-columns: repeat(2, 1fr); }
    }

    .sb-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 18px 20px;
      border-right: 1px solid var(--border);

      &:last-child { border-right: none; }

      .sb-icon { font-size: 22px; }
      .sb-value { font-size: 20px; font-weight: 700; color: var(--text-primary); }
      .sb-label { font-size: 11px; color: var(--text-secondary); margin-top: 2px; }
    }

    .sb-change {
      margin-left: auto;
      display: flex;
      align-items: center;
      gap: 2px;
      font-size: 12px;
      font-weight: 600;

      &.up   { color: #16a34a; }
      &.down { color: #dc2626; }

      .material-icons { font-size: 13px; }
    }

    .report-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      margin-bottom: 20px;
      overflow: hidden;
    }

    .rc-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 24px;
      border-bottom: 1px solid var(--border);

      h3 { font-size: 15px; font-weight: 600; color: var(--text-primary); }
      p  { font-size: 12px; color: var(--text-secondary); margin-top: 3px; }
    }

    .rc-actions { display: flex; gap: 8px; }

    .btn-sm {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 6px 12px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--bg-card);
      font-family: 'Inter', sans-serif;
      font-size: 13px;
      color: var(--text-secondary);
      cursor: pointer;
      transition: all 0.15s;

      &:hover { border-color: var(--primary); color: var(--primary); }

      &.primary {
        background: var(--primary);
        border-color: var(--primary);
        color: #fff;
        &:hover { background: var(--primary-dark); }
      }

      .material-icons { font-size: 15px; }
    }

    .report-table {
      width: 100%;
      border-collapse: collapse;
      font-family: 'Inter', sans-serif;

      thead tr {
        background: #f8f9fb;
      }

      th {
        padding: 12px 20px;
        font-size: 11px;
        font-weight: 600;
        color: var(--text-secondary);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        text-align: left;
        border-bottom: 1px solid var(--border);
      }

      td {
        padding: 14px 20px;
        font-size: 14px;
        color: var(--text-primary);
        border-bottom: 1px solid #f3f4f6;
      }
    }

    .report-row {
      transition: background 0.1s;
      &:hover { background: #f8f9fb; }
    }

    .period-cell {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 600;
    }

    .period-dot {
      width: 8px; height: 8px;
      border-radius: 50%;
    }

    .val-col { font-weight: 500; }

    .growth-badge {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 4px 8px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;

      .material-icons { font-size: 13px; }

      &.up   { background: #dcfce7; color: #16a34a; }
      &.down { background: #fee2e2; color: #dc2626; }
    }

    .spark-bar {
      height: 6px;
      background: var(--bg-main);
      border-radius: 3px;
      overflow: hidden;
      width: 80px;
    }

    .spark-fill {
      height: 100%;
      border-radius: 3px;
      transition: width 0.6s ease;
    }

    tfoot .totals-row td {
      background: #f8f9fb;
      border-top: 2px solid var(--border);
      border-bottom: none;
      font-size: 14px;
    }

    .download-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;

      @media (max-width: 900px) { grid-template-columns: 1fr; }
    }

    .dl-card {
      display: flex;
      align-items: center;
      gap: 14px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 16px 18px;
      box-shadow: var(--shadow-sm);
      transition: box-shadow 0.2s;

      &:hover { box-shadow: var(--shadow-md); }
    }

    .dl-icon {
      width: 44px; height: 44px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      .material-icons { font-size: 22px; }
    }

    .dl-info { flex: 1; }
    .dl-title { font-size: 14px; font-weight: 600; color: var(--text-primary); }
    .dl-desc  { font-size: 12px; color: var(--text-secondary); margin-top: 2px; }

    .dl-btn {
      width: 34px; height: 34px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--bg-card);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-secondary);
      transition: all 0.15s;

      &:hover { background: var(--primary); border-color: var(--primary); color: #fff; }

      .material-icons { font-size: 18px; }
    }
  `]
})
export class ReportsComponent implements OnInit {
  reports: ReportRow[] = [];
  selectedReport = 'quarterly';
  periodColors = ['#3f51b5', '#00bcd4', '#4caf50', '#ff9800', '#9c27b0'];

  totalRevenue = 0;
  totalOrders  = 0;
  totalCustomers = 0;
  avgOrder     = 0;
  avgConversion = 0;
  maxRevenue   = 0;

  reportTypes = [
    { id: 'quarterly', title: 'Quarterly Report',  subtitle: 'Q1–Q4 breakdown',     icon: 'calendar_view_quarter', color: '#3f51b5' },
    { id: 'revenue',   title: 'Revenue Report',    subtitle: 'Revenue deep-dive',    icon: 'attach_money',          color: '#00bcd4' },
    { id: 'customer',  title: 'Customer Report',   subtitle: 'Retention & growth',   icon: 'people',                color: '#4caf50' },
    { id: 'product',   title: 'Product Report',    subtitle: 'SKU performance',      icon: 'inventory_2',           color: '#ff9800' },
  ];

  summaryBanner = [
    { label: 'YTD Revenue',      value: '$1.80M', icon: 'attach_money', color: '#3f51b5', up: true,  change: 14.8 },
    { label: 'Total Orders',     value: '9,442',  icon: 'shopping_bag', color: '#00bcd4', up: true,  change: 11.2 },
    { label: 'New Customers',    value: '4,239',  icon: 'person_add',   color: '#4caf50', up: true,  change: 9.6  },
    { label: 'Avg Conv. Rate',   value: '3.84%',  icon: 'show_chart',   color: '#ff9800', up: true,  change: 7.3  },
  ];

  downloadOptions = [
    { title: 'Full Annual Report',    desc: 'PDF — 24 pages, all quarters',     icon: 'picture_as_pdf', color: '#f44336' },
    { title: 'Revenue Spreadsheet',   desc: 'XLSX — detailed revenue data',     icon: 'table_chart',    color: '#4caf50' },
    { title: 'Executive Summary',     desc: 'PPTX — board presentation deck',   icon: 'slideshow',      color: '#ff9800' },
  ];

  constructor(private dataSvc: DataService) {}

  ngOnInit() {
    this.reports = this.dataSvc.getReports();
    this.totalRevenue    = this.reports.reduce((a, r) => a + r.totalRevenue, 0);
    this.totalOrders     = this.reports.reduce((a, r) => a + r.totalOrders, 0);
    this.totalCustomers  = this.reports.reduce((a, r) => a + r.newCustomers, 0);
    this.avgOrder        = Math.round((this.totalRevenue / this.totalOrders) * 100) / 100;
    this.avgConversion   = Math.round(this.reports.reduce((a, r) => a + r.conversionRate, 0) / this.reports.length * 10) / 10;
    this.maxRevenue      = Math.max(...this.reports.map(r => r.totalRevenue));
  }

  getBarWidth(rev: number): number {
    return Math.round((rev / this.maxRevenue) * 100);
  }
}
