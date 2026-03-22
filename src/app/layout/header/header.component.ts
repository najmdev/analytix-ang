import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatBadgeModule, RouterModule],
  template: `
    <header class="app-header">
      <button class="toggle-btn" (click)="toggle.emit()">
        <span class="material-icons">{{ sidebarCollapsed ? 'menu_open' : 'menu' }}</span>
      </button>

      <div class="header-search">
        <span class="material-icons search-icon">search</span>
        <input type="text" placeholder="Search customers, reports, analytics…" />
        <span class="kbd">⌘K</span>
      </div>

      <div class="header-actions">
        <button class="icon-btn" matBadge="4" matBadgeColor="warn" matBadgeSize="small">
          <span class="material-icons">notifications_none</span>
        </button>

        <button class="icon-btn">
          <span class="material-icons">help_outline</span>
        </button>

        <div class="header-divider"></div>

        <div class="header-user">
          <div class="user-avatar-sm">JD</div>
          <div class="user-details">
            <span class="user-name-sm">John Doe</span>
            <span class="user-org">Acme Corp</span>
          </div>
          <span class="material-icons chevron">expand_more</span>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .app-header {
      height: var(--header-height);
      background: var(--bg-card);
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 0 20px;
      position: sticky;
      top: 0;
      z-index: 50;
      box-shadow: var(--shadow-sm);
    }

    .toggle-btn {
      width: 36px; height: 36px;
      background: none;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-secondary);
      transition: background 0.15s;
      flex-shrink: 0;

      &:hover { background: var(--bg-main); color: var(--text-primary); }

      .material-icons { font-size: 22px; }
    }

    .header-search {
      flex: 1;
      max-width: 480px;
      display: flex;
      align-items: center;
      gap: 8px;
      background: var(--bg-main);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 8px 14px;

      .search-icon { font-size: 18px; color: var(--text-secondary); }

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

      .kbd {
        font-size: 11px;
        background: var(--bg-card);
        border: 1px solid var(--border);
        border-radius: 4px;
        padding: 2px 6px;
        color: var(--text-secondary);
        font-weight: 500;
        flex-shrink: 0;
      }
    }

    .header-actions {
      margin-left: auto;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .icon-btn {
      width: 36px; height: 36px;
      background: none;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-secondary);
      transition: background 0.15s;
      position: relative;

      &:hover { background: var(--bg-main); color: var(--text-primary); }

      .material-icons { font-size: 22px; }
    }

    .header-divider {
      width: 1px;
      height: 24px;
      background: var(--border);
      margin: 0 8px;
    }

    .header-user {
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      padding: 6px 10px;
      border-radius: 10px;
      transition: background 0.15s;

      &:hover { background: var(--bg-main); }
    }

    .user-avatar-sm {
      width: 32px; height: 32px;
      background: linear-gradient(135deg, #3f51b5, #00bcd4);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: 700;
      color: #fff;
    }

    .user-details { display: flex; flex-direction: column; }

    .user-name-sm {
      font-size: 13px;
      font-weight: 600;
      color: var(--text-primary);
      line-height: 1.2;
    }

    .user-org {
      font-size: 11px;
      color: var(--text-secondary);
    }

    .chevron {
      font-size: 18px;
      color: var(--text-secondary);
    }
  `]
})
export class HeaderComponent {
  @Input() sidebarCollapsed = false;
  @Output() toggle = new EventEmitter<void>();
}
