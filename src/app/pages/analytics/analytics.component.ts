import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData } from 'chart.js';
import { DataService } from '../../shared/services/data.service';
import { ProductPerformance, RegionData } from '../../shared/models';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Analytics</h1>
          <p>Deep-dive into your business performance metrics</p>
        </div>
        <div class="tab-group">
          <button *ngFor="let t of tabs" class="tab-btn" [class.active]="activeTab === t" (click)="activeTab = t">{{ t }}</button>
        </div>
      </div>

      <!-- Trend KPIs -->
      <div class="trend-grid">
        <div class="trend-card" *ngFor="let t of trendKpis">
          <div class="trend-top">
            <span class="trend-label">{{ t.label }}</span>
            <span class="trend-pct" [class.up]="t.up" [class.down]="!t.up">
              <span class="material-icons">{{ t.up ? 'trending_up' : 'trending_down' }}</span>
              {{ t.pct }}%
            </span>
          </div>
          <div class="trend-value">{{ t.value }}</div>
          <div class="trend-bar">
            <div class="trend-fill" [style.width]="t.fill + '%'" [style.background]="t.color"></div>
          </div>
        </div>
      </div>

      <!-- Charts Grid -->
      <div class="analytics-grid">

        <!-- Bar - Product Revenue -->
        <div class="a-card tall">
          <div class="a-card-header">
            <h3>Product Revenue</h3>
            <p>Top products by total revenue generated</p>
          </div>
          <div class="a-chart-body">
            <canvas baseChart [data]="productChartData" [options]="productChartOptions" [type]="'bar'"></canvas>
          </div>
        </div>

        <!-- Line - Revenue vs Orders -->
        <div class="a-card tall">
          <div class="a-card-header">
            <h3>Revenue vs Orders Trend</h3>
            <p>Monthly comparison over the year</p>
          </div>
          <div class="a-chart-body">
            <canvas baseChart [data]="trendChartData" [options]="trendChartOptions" [type]="'line'"></canvas>
          </div>
        </div>

        <!-- Region table -->
        <div class="a-card">
          <div class="a-card-header">
            <h3>Revenue by Region</h3>
            <p>Geographic revenue distribution</p>
          </div>
          <div class="region-table">
            <div class="region-header">
              <span>Region</span><span>Revenue</span><span>Share</span><span>Growth</span>
            </div>
            <div class="region-row" *ngFor="let r of regionData; let i = index">
              <div class="region-name">
                <span class="region-rank">{{ i + 1 }}</span>
                {{ r.region }}
              </div>
              <span class="region-revenue">{{ r.revenue | currency:'USD':'symbol':'1.0-0' }}</span>
              <div class="region-share-bar">
                <div class="share-fill" [style.width]="r.share + '%'" [style.background]="regionColors[i]"></div>
                <span>{{ r.share }}%</span>
              </div>
              <span class="growth" [class.up]="r.growth > 0">
                <span class="material-icons">{{ r.growth > 0 ? 'arrow_upward' : 'arrow_downward' }}</span>
                {{ r.growth }}%
              </span>
            </div>
          </div>
        </div>

        <!-- Product table -->
        <div class="a-card">
          <div class="a-card-header">
            <h3>Product Performance</h3>
            <p>Sales and growth by product</p>
          </div>
          <div class="product-table">
            <div class="pt-header">
              <span>Product</span><span>Category</span><span>Sales</span><span>Growth</span>
            </div>
            <div class="pt-row" *ngFor="let p of productData">
              <span class="pt-name">{{ p.product }}</span>
              <span class="pt-cat">{{ p.category }}</span>
              <span class="pt-sales">{{ p.sales | number }}</span>
              <span class="growth" [class.up]="p.growth > 0" [class.down]="p.growth < 0">
                <span class="material-icons">{{ p.growth >= 0 ? 'arrow_upward' : 'arrow_downward' }}</span>
                {{ p.growth }}%
              </span>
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
      margin-bottom: 24px;
      flex-wrap: wrap;
      gap: 16px;
    }

    .tab-group {
      display: flex;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 4px;
      gap: 2px;
    }

    .tab-btn {
      padding: 6px 16px;
      border: none;
      border-radius: 7px;
      background: none;
      font-family: 'Inter', sans-serif;
      font-size: 13px;
      font-weight: 500;
      color: var(--text-secondary);
      cursor: pointer;
      transition: all 0.15s;

      &.active {
        background: var(--primary);
        color: #fff;
      }

      &:not(.active):hover { background: var(--bg-main); }
    }

    .trend-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-bottom: 24px;
    }

    .trend-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      padding: 18px 20px;
      transition: box-shadow 0.2s, transform 0.2s;

      &:hover { box-shadow: var(--shadow-md); transform: translateY(-2px); }
    }

    .trend-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
    }

    .trend-label { font-size: 12px; color: var(--text-secondary); font-weight: 500; }

    .trend-pct {
      display: flex;
      align-items: center;
      gap: 2px;
      font-size: 12px;
      font-weight: 600;

      .material-icons { font-size: 14px; }
      &.up   { color: #16a34a; }
      &.down { color: #dc2626; }
    }

    .trend-value {
      font-size: 22px;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 12px;
    }

    .trend-bar {
      height: 4px;
      background: var(--bg-main);
      border-radius: 2px;
      overflow: hidden;
    }

    .trend-fill {
      height: 100%;
      border-radius: 2px;
      transition: width 0.8s ease;
    }

    .analytics-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
    }

    .a-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      padding: 20px 24px;
    }

    .a-card-header {
      margin-bottom: 20px;

      h3 { font-size: 15px; font-weight: 600; color: var(--text-primary); margin-bottom: 3px; }
      p  { font-size: 12px; color: var(--text-secondary); }
    }

    .a-chart-body {
      height: 240px;
      position: relative;
    }

    /* Region Table */
    .region-table { display: flex; flex-direction: column; gap: 0; }

    .region-header {
      display: grid;
      grid-template-columns: 2fr 1.5fr 2fr 1fr;
      padding: 8px 0;
      border-bottom: 1px solid var(--border);
      font-size: 11px;
      font-weight: 600;
      color: var(--text-secondary);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .region-row {
      display: grid;
      grid-template-columns: 2fr 1.5fr 2fr 1fr;
      padding: 12px 0;
      border-bottom: 1px solid #f3f4f6;
      align-items: center;

      &:last-child { border-bottom: none; }
    }

    .region-name {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      font-weight: 500;
      color: var(--text-primary);
    }

    .region-rank {
      width: 20px; height: 20px;
      background: var(--primary-light);
      color: var(--primary);
      border-radius: 50%;
      font-size: 10px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .region-revenue { font-size: 13px; font-weight: 600; color: var(--text-primary); }

    .region-share-bar {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      color: var(--text-secondary);
    }

    .share-fill {
      height: 5px;
      border-radius: 3px;
      flex-shrink: 0;
      transition: width 0.6s ease;
    }

    .growth {
      display: flex;
      align-items: center;
      gap: 2px;
      font-size: 12px;
      font-weight: 600;
      color: #dc2626;

      &.up { color: #16a34a; }

      .material-icons { font-size: 13px; }
    }

    /* Product Table */
    .product-table { display: flex; flex-direction: column; }

    .pt-header {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr;
      padding: 8px 0;
      border-bottom: 1px solid var(--border);
      font-size: 11px;
      font-weight: 600;
      color: var(--text-secondary);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .pt-row {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr;
      padding: 10px 0;
      border-bottom: 1px solid #f3f4f6;
      align-items: center;

      &:last-child { border-bottom: none; }
    }

    .pt-name  { font-size: 13px; font-weight: 500; color: var(--text-primary); }
    .pt-cat   { font-size: 12px; color: var(--text-secondary); }
    .pt-sales { font-size: 13px; font-weight: 600; color: var(--text-primary); }

    .down { color: #dc2626 !important; }
  `]
})
export class AnalyticsComponent implements OnInit {
  tabs = ['Overview', 'Revenue', 'Customers', 'Products'];
  activeTab = 'Overview';

  trendKpis = [
    { label: 'Conversion Rate', value: '4.2%',   pct: 12.4, fill: 68, color: '#3f51b5', up: true  },
    { label: 'Avg Session',     value: '4m 32s',  pct: 8.1,  fill: 55, color: '#00bcd4', up: true  },
    { label: 'Bounce Rate',     value: '31.8%',   pct: -3.2, fill: 32, color: '#f44336', up: false },
    { label: 'Retention',       value: '78.4%',   pct: 6.5,  fill: 78, color: '#4caf50', up: true  },
  ];

  regionColors = ['#3f51b5', '#00bcd4', '#4caf50', '#ff9800', '#9c27b0'];
  regionData: RegionData[] = [];
  productData: ProductPerformance[] = [];

  productChartData: ChartData<'bar'> = { labels: [], datasets: [] };
  productChartOptions: ChartConfiguration<'bar'>['options'] = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e2a4a',
        callbacks: { label: (c) => ` $${Number(c.parsed.x).toLocaleString()}` }
      }
    },
    scales: {
      x: {
        grid: { color: '#f0f0f4' },
        border: { display: false },
        ticks: { callback: (v) => '$' + (Number(v) / 1000).toFixed(0) + 'K' }
      },
      y: { grid: { display: false }, border: { display: false } }
    }
  };

  trendChartData: ChartData<'line'> = { labels: [], datasets: [] };
  trendChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { boxWidth: 10, font: { family: 'Inter', size: 12 } }
      }
    },
    scales: {
      x: { grid: { display: false }, border: { display: false } },
      y: { grid: { color: '#f0f0f4' }, border: { display: false } }
    },
    elements: { point: { radius: 3 } }
  };

  constructor(private dataSvc: DataService) {}

  ngOnInit() {
    this.regionData = this.dataSvc.getRegionData();
    this.productData = this.dataSvc.getProductPerformance();

    const sales = this.dataSvc.getMonthlySales();

    this.productChartData = {
      labels: this.productData.map(p => p.product),
      datasets: [{
        label: 'Revenue',
        data: this.productData.map(p => p.revenue),
        backgroundColor: [
          '#3f51b5','#00bcd4','#4caf50','#ff9800','#9c27b0','#e91e63','#f44336','#2196f3'
        ],
        borderRadius: 4,
        borderSkipped: false,
      }]
    };

    this.trendChartData = {
      labels: sales.map(s => s.month),
      datasets: [
        {
          label: 'Revenue ($)',
          data: sales.map(s => s.revenue),
          borderColor: '#3f51b5',
          backgroundColor: 'rgba(63,81,181,0.1)',
          fill: false,
          borderWidth: 2.5,
          tension: 0.4,
        },
        {
          label: 'Orders × 100',
          data: sales.map(s => s.orders * 100),
          borderColor: '#00bcd4',
          backgroundColor: 'rgba(0,188,212,0.08)',
          fill: false,
          borderWidth: 2,
          tension: 0.4,
        }
      ]
    };
  }
}
