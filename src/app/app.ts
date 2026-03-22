import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { HeaderComponent } from './layout/header/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, SidebarComponent, HeaderComponent],
  template: `
    <div class="app-shell">
      <app-sidebar [collapsed]="sidebarCollapsed"></app-sidebar>
      <div class="app-main" [class.expanded]="sidebarCollapsed">
        <app-header [sidebarCollapsed]="sidebarCollapsed" (toggle)="toggleSidebar()"></app-header>
        <main class="app-content">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .app-shell {
      display: flex;
      min-height: 100vh;
    }

    .app-main {
      margin-left: var(--sidebar-width);
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      transition: margin-left 0.3s ease;

      &.expanded { margin-left: 68px; }
    }

    .app-content {
      flex: 1;
      overflow-y: auto;
    }
  `]
})
export class App {
  sidebarCollapsed = false;

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }
}
