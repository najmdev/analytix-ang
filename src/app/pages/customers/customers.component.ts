import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatChipsModule } from '@angular/material/chips';
import { DataService } from '../../shared/services/data.service';
import { Customer } from '../../shared/models';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatTableModule, MatPaginatorModule, MatSortModule,
    MatInputModule, MatFormFieldModule, MatSelectModule,
    MatIconModule, MatButtonModule, MatTooltipModule, MatChipsModule
  ],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Customers</h1>
          <p>Manage and monitor your customer accounts</p>
        </div>
        <button class="btn-primary">
          <span class="material-icons">person_add</span>
          Add Customer
        </button>
      </div>

      <!-- Stats Strip -->
      <div class="stats-strip">
        <div class="stat-item" *ngFor="let s of statsStrip">
          <span class="stat-icon material-icons" [style.color]="s.color">{{ s.icon }}</span>
          <div>
            <p class="stat-value">{{ s.value }}</p>
            <p class="stat-label">{{ s.label }}</p>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="table-toolbar">
        <div class="search-box">
          <span class="material-icons">search</span>
          <input placeholder="Search by name, email, company…" [(ngModel)]="searchTerm" (ngModelChange)="applyFilter()" />
          <span class="material-icons clear" *ngIf="searchTerm" (click)="clearSearch()">close</span>
        </div>

        <div class="filter-group">
          <select class="select-filter" [(ngModel)]="statusFilter" (ngModelChange)="applyFilter()">
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="pending">Pending</option>
            <option value="review">Review</option>
          </select>

          <select class="select-filter" [(ngModel)]="countryFilter" (ngModelChange)="applyFilter()">
            <option value="">All Countries</option>
            <option *ngFor="let c of countries" [value]="c">{{ c }}</option>
          </select>

          <button class="btn-icon" matTooltip="Export CSV">
            <span class="material-icons">download</span>
          </button>
          <button class="btn-icon" matTooltip="Refresh">
            <span class="material-icons">refresh</span>
          </button>
        </div>
      </div>

      <!-- Table -->
      <div class="table-card">
        <table mat-table [dataSource]="dataSource" matSort class="customers-table">

          <!-- Checkbox col -->
          <ng-container matColumnDef="select">
            <th mat-header-cell *matHeaderCellDef>
              <input type="checkbox" class="table-checkbox" />
            </th>
            <td mat-cell *matCellDef="let row">
              <input type="checkbox" class="table-checkbox" />
            </td>
          </ng-container>

          <!-- Customer col -->
          <ng-container matColumnDef="name">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Customer</th>
            <td mat-cell *matCellDef="let row">
              <div class="customer-cell">
                <div class="avatar-circle" [style.background]="getAvatarColor(row.name)">
                  {{ getInitials(row.name) }}
                </div>
                <div>
                  <p class="customer-name">{{ row.name }}</p>
                  <p class="customer-email">{{ row.email }}</p>
                </div>
              </div>
            </td>
          </ng-container>

          <!-- Company col -->
          <ng-container matColumnDef="company">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Company</th>
            <td mat-cell *matCellDef="let row" class="secondary-text">{{ row.company }}</td>
          </ng-container>

          <!-- Country col -->
          <ng-container matColumnDef="country">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Country</th>
            <td mat-cell *matCellDef="let row" class="secondary-text">{{ row.country }}</td>
          </ng-container>

          <!-- Revenue col -->
          <ng-container matColumnDef="revenue">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Revenue</th>
            <td mat-cell *matCellDef="let row">
              <span class="revenue-val">{{ row.revenue | currency }}</span>
            </td>
          </ng-container>

          <!-- Orders col -->
          <ng-container matColumnDef="orders">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Orders</th>
            <td mat-cell *matCellDef="let row" class="secondary-text">{{ row.orders }}</td>
          </ng-container>

          <!-- Status col -->
          <ng-container matColumnDef="status">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Status</th>
            <td mat-cell *matCellDef="let row">
              <span class="status-badge" [class]="row.status">{{ row.status | titlecase }}</span>
            </td>
          </ng-container>

          <!-- Join Date col -->
          <ng-container matColumnDef="joinDate">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Join Date</th>
            <td mat-cell *matCellDef="let row" class="secondary-text">{{ row.joinDate | date:'MMM d, y' }}</td>
          </ng-container>

          <!-- Actions col -->
          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef></th>
            <td mat-cell *matCellDef="let row">
              <div class="action-btns">
                <button class="action-btn" matTooltip="View Details">
                  <span class="material-icons">visibility</span>
                </button>
                <button class="action-btn" matTooltip="Edit">
                  <span class="material-icons">edit</span>
                </button>
                <button class="action-btn danger" matTooltip="Delete">
                  <span class="material-icons">delete_outline</span>
                </button>
              </div>
            </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;" class="table-row"></tr>

          <!-- No data row -->
          <tr class="mat-row" *matNoDataRow>
            <td class="mat-cell no-data" [attr.colspan]="displayedColumns.length">
              <span class="material-icons">search_off</span>
              No customers found matching "{{ searchTerm }}"
            </td>
          </tr>
        </table>

        <mat-paginator [pageSizeOptions]="[5, 10, 25]" [pageSize]="10" showFirstLastButtons></mat-paginator>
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

    .btn-primary {
      display: flex;
      align-items: center;
      gap: 6px;
      background: var(--primary);
      color: #fff;
      border: none;
      border-radius: 10px;
      padding: 10px 18px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      font-family: 'Inter', sans-serif;
      transition: background 0.15s;

      &:hover { background: var(--primary-dark); }
      .material-icons { font-size: 18px; }
    }

    .stats-strip {
      display: flex;
      gap: 0;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      margin-bottom: 20px;
      overflow: hidden;
    }

    .stat-item {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 20px;
      border-right: 1px solid var(--border);

      &:last-child { border-right: none; }

      .stat-icon { font-size: 24px; }
      .stat-value { font-size: 20px; font-weight: 700; color: var(--text-primary); }
      .stat-label { font-size: 12px; color: var(--text-secondary); margin-top: 2px; }
    }

    .table-toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
      flex-wrap: wrap;
    }

    .search-box {
      display: flex;
      align-items: center;
      gap: 8px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 9px 14px;
      flex: 1;
      max-width: 400px;
      transition: border-color 0.15s;

      &:focus-within { border-color: var(--primary); }

      .material-icons { font-size: 18px; color: var(--text-secondary); }

      input {
        flex: 1;
        border: none;
        background: none;
        outline: none;
        font-family: 'Inter', sans-serif;
        font-size: 14px;
        color: var(--text-primary);
        &::placeholder { color: var(--text-secondary); }
      }

      .clear { cursor: pointer; color: var(--text-secondary); &:hover { color: var(--text-primary); } }
    }

    .filter-group {
      display: flex;
      gap: 10px;
      align-items: center;
    }

    .select-filter {
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 9px 12px;
      font-family: 'Inter', sans-serif;
      font-size: 13px;
      color: var(--text-secondary);
      background: var(--bg-card);
      cursor: pointer;
      outline: none;
      transition: border-color 0.15s;

      &:focus { border-color: var(--primary); }
    }

    .btn-icon {
      width: 36px; height: 36px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--bg-card);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-secondary);
      transition: all 0.15s;

      &:hover { background: var(--bg-main); color: var(--text-primary); border-color: var(--primary); }

      .material-icons { font-size: 18px; }
    }

    .table-card {
      background: var(--bg-card);
      border-radius: var(--radius);
      border: 1px solid var(--border);
      box-shadow: var(--shadow-sm);
      overflow: hidden;
    }

    .customers-table {
      width: 100%;
      font-family: 'Inter', sans-serif;

      .mat-mdc-header-cell {
        font-size: 12px;
        font-weight: 600;
        color: var(--text-secondary);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        background: #f8f9fb;
        border-bottom: 1px solid var(--border);
        padding: 14px 16px;
      }

      .mat-mdc-cell {
        padding: 14px 16px;
        border-bottom: 1px solid #f3f4f6;
      }
    }

    .table-row:hover { background: #f8f9fb; }

    .customer-cell {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .avatar-circle {
      width: 36px; height: 36px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 700;
      color: #fff;
      flex-shrink: 0;
    }

    .customer-name { font-size: 14px; font-weight: 600; color: var(--text-primary); }
    .customer-email { font-size: 12px; color: var(--text-secondary); }
    .secondary-text { font-size: 13px; color: var(--text-secondary); }
    .revenue-val { font-size: 14px; font-weight: 600; color: var(--text-primary); }

    .table-checkbox {
      width: 16px; height: 16px;
      accent-color: var(--primary);
      cursor: pointer;
    }

    .action-btns {
      display: flex;
      gap: 4px;
      opacity: 0;
      transition: opacity 0.15s;
    }

    .table-row:hover .action-btns { opacity: 1; }

    .action-btn {
      width: 30px; height: 30px;
      border: none;
      border-radius: 6px;
      background: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-secondary);
      transition: all 0.15s;

      .material-icons { font-size: 17px; }

      &:hover { background: var(--bg-main); color: var(--primary); }
      &.danger:hover { background: #fee2e2; color: #dc2626; }
    }

    .no-data {
      text-align: center;
      padding: 40px !important;
      color: var(--text-secondary);
      font-size: 14px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;

      .material-icons { font-size: 36px; color: #c1c8d4; }
    }
  `]
})
export class CustomersComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns = ['select', 'name', 'company', 'country', 'revenue', 'orders', 'status', 'joinDate', 'actions'];
  dataSource = new MatTableDataSource<Customer>();
  searchTerm = '';
  statusFilter = '';
  countryFilter = '';
  countries: string[] = [];

  statsStrip = [
    { label: 'Total Customers', value: '20', icon: 'people',      color: '#3f51b5' },
    { label: 'Active',          value: '5',  icon: 'check_circle', color: '#16a34a' },
    { label: 'Pending',         value: '5',  icon: 'hourglass_empty', color: '#d97706' },
    { label: 'Under Review',    value: '5',  icon: 'rate_review',  color: '#2563eb' },
    { label: 'Inactive',        value: '5',  icon: 'cancel',       color: '#dc2626' },
  ];

  constructor(private dataSvc: DataService) {}

  ngOnInit() {
    const customers = this.dataSvc.getCustomers();
    this.dataSource.data = customers;
    this.countries = [...new Set(customers.map(c => c.country))].sort();

    this.dataSource.filterPredicate = (data: Customer, filter: string) => {
      const [term, status, country] = filter.split('||');
      const matchTerm = !term || [data.name, data.email, data.company].some(v => v.toLowerCase().includes(term));
      const matchStatus = !status || data.status === status;
      const matchCountry = !country || data.country === country;
      return matchTerm && matchStatus && matchCountry;
    };
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter() {
    this.dataSource.filter = [this.searchTerm.toLowerCase(), this.statusFilter, this.countryFilter].join('||');
    if (this.dataSource.paginator) this.dataSource.paginator.firstPage();
  }

  clearSearch() {
    this.searchTerm = '';
    this.applyFilter();
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  getAvatarColor(name: string): string {
    const colors = ['#3f51b5', '#00bcd4', '#4caf50', '#ff9800', '#9c27b0', '#e91e63', '#f44336', '#2196f3'];
    const idx = name.charCodeAt(0) % colors.length;
    return colors[idx];
  }
}
