import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, MatSlideToggleModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your account preferences and application configuration</p>
        </div>
        <button class="btn-primary">
          <span class="material-icons">save</span>
          Save Changes
        </button>
      </div>

      <div class="settings-layout">
        <!-- Sidebar nav -->
        <div class="settings-nav">
          <button
            *ngFor="let s of sections"
            class="sn-item"
            [class.active]="activeSection === s.id"
            (click)="activeSection = s.id"
          >
            <span class="material-icons">{{ s.icon }}</span>
            {{ s.label }}
          </button>
        </div>

        <!-- Settings content -->
        <div class="settings-content">

          <!-- Profile section -->
          <div class="settings-section" *ngIf="activeSection === 'profile'">
            <h2>Profile Information</h2>
            <p class="section-desc">Update your personal information and profile photo</p>

            <div class="profile-pic-row">
              <div class="profile-avatar">JD</div>
              <div>
                <button class="btn-outline-sm">
                  <span class="material-icons">upload</span>
                  Upload Photo
                </button>
                <p class="hint">JPG, PNG or GIF — max 5MB</p>
              </div>
            </div>

            <div class="form-grid">
              <div class="form-group">
                <label>First Name</label>
                <input type="text" value="John" />
              </div>
              <div class="form-group">
                <label>Last Name</label>
                <input type="text" value="Doe" />
              </div>
              <div class="form-group full">
                <label>Email Address</label>
                <input type="email" value="john.doe@acmecorp.com" />
              </div>
              <div class="form-group">
                <label>Job Title</label>
                <input type="text" value="Administrator" />
              </div>
              <div class="form-group">
                <label>Department</label>
                <select>
                  <option>Engineering</option>
                  <option selected>Management</option>
                  <option>Sales</option>
                  <option>Marketing</option>
                </select>
              </div>
              <div class="form-group full">
                <label>Bio</label>
                <textarea rows="3">Full-stack administrator overseeing operations at Acme Corp.</textarea>
              </div>
            </div>
          </div>

          <!-- Notifications section -->
          <div class="settings-section" *ngIf="activeSection === 'notifications'">
            <h2>Notification Preferences</h2>
            <p class="section-desc">Choose how and when you receive notifications</p>

            <div class="notif-group" *ngFor="let group of notifGroups">
              <h4 class="notif-group-title">{{ group.title }}</h4>
              <div class="notif-row" *ngFor="let item of group.items">
                <div class="notif-info">
                  <p class="notif-label">{{ item.label }}</p>
                  <p class="notif-desc">{{ item.desc }}</p>
                </div>
                <mat-slide-toggle [(ngModel)]="item.enabled" color="primary"></mat-slide-toggle>
              </div>
            </div>
          </div>

          <!-- Security section -->
          <div class="settings-section" *ngIf="activeSection === 'security'">
            <h2>Security Settings</h2>
            <p class="section-desc">Manage your password, 2FA, and active sessions</p>

            <div class="security-card">
              <div class="sc-header">
                <span class="material-icons sc-icon" style="color: #3f51b5">lock</span>
                <div>
                  <h4>Password</h4>
                  <p>Last changed 45 days ago</p>
                </div>
                <button class="btn-outline-sm">Change Password</button>
              </div>
            </div>

            <div class="security-card">
              <div class="sc-header">
                <span class="material-icons sc-icon" style="color: #4caf50">verified_user</span>
                <div>
                  <h4>Two-Factor Authentication</h4>
                  <p>Enabled via authenticator app</p>
                </div>
                <span class="status-badge active">Enabled</span>
              </div>
            </div>

            <div class="security-card">
              <div class="sc-header">
                <span class="material-icons sc-icon" style="color: #ff9800">devices</span>
                <div>
                  <h4>Active Sessions</h4>
                  <p>3 devices currently logged in</p>
                </div>
                <button class="btn-danger-sm">Revoke All</button>
              </div>
            </div>

            <h4 style="margin: 20px 0 12px; color: var(--text-secondary); font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Active Sessions</h4>
            <div class="session-row" *ngFor="let s of sessions">
              <span class="material-icons s-icon" [style.color]="s.color">{{ s.icon }}</span>
              <div class="s-info">
                <p class="s-device">{{ s.device }}</p>
                <p class="s-meta">{{ s.location }} · {{ s.time }}</p>
              </div>
              <span class="status-badge" [class]="s.current ? 'active' : 'pending'">{{ s.current ? 'Current' : 'Active' }}</span>
            </div>
          </div>

          <!-- Appearance section -->
          <div class="settings-section" *ngIf="activeSection === 'appearance'">
            <h2>Appearance</h2>
            <p class="section-desc">Customize the look and feel of your dashboard</p>

            <div class="form-group">
              <label>Theme</label>
              <div class="theme-options">
                <div class="theme-opt selected">
                  <div class="theme-preview light"></div>
                  <span>Light</span>
                </div>
                <div class="theme-opt">
                  <div class="theme-preview dark"></div>
                  <span>Dark</span>
                </div>
                <div class="theme-opt">
                  <div class="theme-preview system"></div>
                  <span>System</span>
                </div>
              </div>
            </div>

            <div class="form-group">
              <label>Accent Color</label>
              <div class="color-options">
                <div class="color-dot selected" style="background: #3f51b5" title="Indigo"></div>
                <div class="color-dot" style="background: #00bcd4" title="Cyan"></div>
                <div class="color-dot" style="background: #4caf50" title="Green"></div>
                <div class="color-dot" style="background: #ff9800" title="Orange"></div>
                <div class="color-dot" style="background: #9c27b0" title="Purple"></div>
                <div class="color-dot" style="background: #e91e63" title="Pink"></div>
              </div>
            </div>

            <div class="form-group">
              <label>Sidebar</label>
              <select>
                <option selected>Expanded</option>
                <option>Collapsed</option>
              </select>
            </div>

            <div class="form-group">
              <label>Language</label>
              <select>
                <option selected>English (US)</option>
                <option>French (FR)</option>
                <option>German (DE)</option>
                <option>Spanish (ES)</option>
              </select>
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
      .material-icons { font-size: 18px; }
      &:hover { background: var(--primary-dark); }
    }

    .settings-layout {
      display: flex;
      gap: 20px;
    }

    .settings-nav {
      width: 200px;
      flex-shrink: 0;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 8px;
      height: fit-content;
      box-shadow: var(--shadow-sm);
    }

    .sn-item {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      padding: 10px 12px;
      border: none;
      border-radius: 8px;
      background: none;
      font-family: 'Inter', sans-serif;
      font-size: 14px;
      font-weight: 500;
      color: var(--text-secondary);
      cursor: pointer;
      transition: all 0.15s;
      text-align: left;

      .material-icons { font-size: 20px; }

      &:hover { background: var(--bg-main); color: var(--text-primary); }
      &.active { background: var(--primary-light); color: var(--primary); }
    }

    .settings-content {
      flex: 1;
    }

    .settings-section {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 24px;
      box-shadow: var(--shadow-sm);

      h2 { font-size: 18px; font-weight: 700; color: var(--text-primary); margin-bottom: 4px; }
    }

    .section-desc { font-size: 13px; color: var(--text-secondary); margin-bottom: 24px; }

    .profile-pic-row {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 24px;
    }

    .profile-avatar {
      width: 64px; height: 64px;
      background: linear-gradient(135deg, #3f51b5, #00bcd4);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      font-weight: 700;
      color: #fff;
    }

    .btn-outline-sm {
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
      .material-icons { font-size: 15px; }
      &:hover { border-color: var(--primary); color: var(--primary); }
    }

    .btn-danger-sm {
      padding: 6px 12px;
      border: 1px solid #fee2e2;
      border-radius: 8px;
      background: #fff;
      font-family: 'Inter', sans-serif;
      font-size: 13px;
      color: #dc2626;
      cursor: pointer;
      transition: all 0.15s;
      &:hover { background: #fee2e2; }
    }

    .hint { font-size: 11px; color: var(--text-secondary); margin-top: 4px; }

    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 6px;

      &.full { grid-column: 1 / -1; }

      label { font-size: 13px; font-weight: 500; color: var(--text-primary); }

      input, select, textarea {
        border: 1px solid var(--border);
        border-radius: 8px;
        padding: 9px 12px;
        font-family: 'Inter', sans-serif;
        font-size: 14px;
        color: var(--text-primary);
        background: var(--bg-main);
        outline: none;
        transition: border-color 0.15s;
        resize: vertical;

        &:focus { border-color: var(--primary); background: var(--bg-card); }
      }
    }

    /* Notifications */
    .notif-group { margin-bottom: 24px; }
    .notif-group-title { font-size: 13px; font-weight: 600; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px; }

    .notif-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 14px 0;
      border-bottom: 1px solid var(--border);

      &:last-child { border-bottom: none; }
    }

    .notif-label { font-size: 14px; font-weight: 500; color: var(--text-primary); }
    .notif-desc  { font-size: 12px; color: var(--text-secondary); margin-top: 2px; }

    /* Security */
    .security-card {
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 16px;
      margin-bottom: 12px;
    }

    .sc-header {
      display: flex;
      align-items: center;
      gap: 14px;

      h4 { font-size: 14px; font-weight: 600; color: var(--text-primary); }
      p  { font-size: 12px; color: var(--text-secondary); margin-top: 2px; }
    }

    .sc-icon { font-size: 22px; flex-shrink: 0; }

    .sc-header > *:last-child { margin-left: auto; }

    .session-row {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      background: var(--bg-main);
      border-radius: 10px;
      margin-bottom: 8px;

      .s-icon { font-size: 22px; }
      .s-device { font-size: 14px; font-weight: 500; color: var(--text-primary); }
      .s-meta   { font-size: 12px; color: var(--text-secondary); margin-top: 2px; }
      .s-info   { flex: 1; }
    }

    /* Appearance */
    .theme-options { display: flex; gap: 12px; }
    .theme-opt {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      font-size: 12px;
      color: var(--text-secondary);

      &.selected { color: var(--primary); }
    }

    .theme-preview {
      width: 72px; height: 48px;
      border-radius: 8px;
      border: 2px solid transparent;

      &.light  { background: #f4f6f9; border-color: #d1d5db; }
      &.dark   { background: #1e2a4a; }
      &.system { background: linear-gradient(135deg, #f4f6f9 50%, #1e2a4a 50%); }
    }

    .theme-opt.selected .theme-preview { border-color: var(--primary); }

    .color-options { display: flex; gap: 10px; }
    .color-dot {
      width: 28px; height: 28px;
      border-radius: 50%;
      cursor: pointer;
      border: 3px solid transparent;
      transition: transform 0.15s;

      &.selected { border-color: #fff; box-shadow: 0 0 0 2px var(--primary); }
      &:hover { transform: scale(1.15); }
    }
  `]
})
export class SettingsComponent {
  activeSection = 'profile';

  sections = [
    { id: 'profile',       label: 'Profile',       icon: 'person'         },
    { id: 'notifications', label: 'Notifications', icon: 'notifications'  },
    { id: 'security',      label: 'Security',      icon: 'security'       },
    { id: 'appearance',    label: 'Appearance',    icon: 'palette'        },
  ];

  notifGroups = [
    {
      title: 'Email Notifications',
      items: [
        { label: 'New Orders',          desc: 'Receive an email when a new order is placed',          enabled: true  },
        { label: 'Payment Received',    desc: 'Receive an email when a payment is processed',         enabled: true  },
        { label: 'Customer Signup',     desc: 'Get notified when a new customer registers',           enabled: false },
        { label: 'Weekly Summary',      desc: 'Weekly digest of business performance metrics',        enabled: true  },
      ]
    },
    {
      title: 'In-App Notifications',
      items: [
        { label: 'System Alerts',       desc: 'Critical system alerts and warnings',                  enabled: true  },
        { label: 'Team Mentions',       desc: 'When someone mentions you in a comment',               enabled: true  },
        { label: 'Report Ready',        desc: 'When a scheduled report finishes generating',          enabled: false },
      ]
    }
  ];

  sessions = [
    { device: 'MacBook Pro — Chrome 124',    location: 'San Francisco, US', time: 'Now',          icon: 'laptop_mac', color: '#3f51b5', current: true  },
    { device: 'iPhone 15 — Safari',          location: 'San Francisco, US', time: '2h ago',       icon: 'smartphone', color: '#00bcd4', current: false },
    { device: 'Windows PC — Edge 124',       location: 'New York, US',      time: 'Yesterday',    icon: 'desktop_windows', color: '#4caf50', current: false },
  ];
}
