import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterLinkActive } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  badge?: number;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLinkActive, MatTooltipModule],
  template: `
    <aside class="sidebar" [class.collapsed]="collapsed">
      <!-- Logo -->
      <div class="sidebar-logo">
        <div class="logo-icon">
          <span class="material-icons">analytics</span>
        </div>
        <span class="logo-text" *ngIf="!collapsed">AnalytiX</span>
      </div>

      <!-- Nav -->
      <nav class="sidebar-nav">
        <p class="nav-section-label" *ngIf="!collapsed">MAIN MENU</p>
        <a
          *ngFor="let item of navItems"
          [routerLink]="item.route"
          routerLinkActive="active"
          class="nav-item"
          [matTooltip]="collapsed ? item.label : ''"
          matTooltipPosition="right"
        >
          <span class="material-icons">{{ item.icon }}</span>
          <span class="nav-label" *ngIf="!collapsed">{{ item.label }}</span>
          <span class="nav-badge" *ngIf="item.badge && !collapsed">{{ item.badge }}</span>
        </a>

        <div class="nav-divider"></div>
        <p class="nav-section-label" *ngIf="!collapsed">SYSTEM</p>

        <a routerLink="/settings" routerLinkActive="active" class="nav-item">
          <span class="material-icons">settings</span>
          <span class="nav-label" *ngIf="!collapsed">Settings</span>
        </a>
      </nav>

      <!-- User -->
      <div class="sidebar-user" *ngIf="!collapsed">
        <div class="user-avatar">JD</div>
        <div class="user-info">
          <span class="user-name">John Doe</span>
          <span class="user-role">Administrator</span>
        </div>
        <span class="material-icons logout-icon">logout</span>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: var(--sidebar-width);
      height: 100vh;
      background: #1e2a4a;
      display: flex;
      flex-direction: column;
      position: fixed;
      left: 0; top: 0;
      z-index: 100;
      transition: width 0.3s ease;
      overflow: hidden;

      &.collapsed { width: 68px; }
    }

    .sidebar-logo {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 20px 16px;
      border-bottom: 1px solid rgba(255,255,255,0.08);
      min-height: 64px;
    }

    .logo-icon {
      width: 36px; height: 36px;
      background: linear-gradient(135deg, #3f51b5, #00bcd4);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;

      .material-icons { color: #fff; font-size: 20px; }
    }

    .logo-text {
      font-size: 20px;
      font-weight: 700;
      color: #fff;
      letter-spacing: -0.5px;
      white-space: nowrap;
    }

    .sidebar-nav {
      flex: 1;
      padding: 16px 8px;
      overflow-y: auto;
      overflow-x: hidden;
    }

    .nav-section-label {
      font-size: 10px;
      font-weight: 600;
      color: rgba(255,255,255,0.35);
      letter-spacing: 1px;
      padding: 8px 12px 4px;
      white-space: nowrap;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 12px;
      border-radius: 8px;
      margin-bottom: 2px;
      color: rgba(255,255,255,0.65);
      text-decoration: none;
      transition: all 0.15s ease;
      cursor: pointer;
      white-space: nowrap;
      position: relative;

      .material-icons { font-size: 20px; flex-shrink: 0; }

      &:hover {
        background: rgba(255,255,255,0.08);
        color: #fff;
      }

      &.active {
        background: linear-gradient(135deg, rgba(63,81,181,0.5), rgba(0,188,212,0.3));
        color: #fff;
        font-weight: 600;

        &::before {
          content: '';
          position: absolute;
          left: 0; top: 50%;
          transform: translateY(-50%);
          width: 3px; height: 20px;
          background: #00bcd4;
          border-radius: 0 2px 2px 0;
        }
      }
    }

    .nav-label { font-size: 14px; font-weight: 500; }

    .nav-badge {
      margin-left: auto;
      background: #00bcd4;
      color: #fff;
      font-size: 10px;
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 10px;
    }

    .nav-divider {
      height: 1px;
      background: rgba(255,255,255,0.08);
      margin: 12px 12px;
    }

    .sidebar-user {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 16px;
      border-top: 1px solid rgba(255,255,255,0.08);
    }

    .user-avatar {
      width: 34px; height: 34px;
      background: linear-gradient(135deg, #3f51b5, #00bcd4);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 700;
      color: #fff;
      flex-shrink: 0;
    }

    .user-info {
      flex: 1;
      overflow: hidden;
    }

    .user-name {
      display: block;
      font-size: 13px;
      font-weight: 600;
      color: #fff;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .user-role {
      display: block;
      font-size: 11px;
      color: rgba(255,255,255,0.45);
    }

    .logout-icon {
      font-size: 18px;
      color: rgba(255,255,255,0.35);
      cursor: pointer;
      transition: color 0.15s;

      &:hover { color: rgba(255,255,255,0.75); }
    }
  `]
})
export class SidebarComponent {
  @Input() collapsed = false;

  navItems: NavItem[] = [
    { label: 'Dashboard',  icon: 'dashboard',   route: '/dashboard' },
    { label: 'Analytics',  icon: 'bar_chart',   route: '/analytics' },
    { label: 'Customers',  icon: 'people',      route: '/customers', badge: 3 },
    { label: 'Reports',    icon: 'assessment',  route: '/reports' },
  ];
}
