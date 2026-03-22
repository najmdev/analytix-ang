import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KpiCard } from '../../models';

@Component({
  selector: 'app-kpi-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="kpi-card">
      <div class="kpi-icon" [style.background]="card.color + '18'" [style.color]="card.color">
        <span class="material-icons">{{ card.icon }}</span>
      </div>
      <div class="kpi-content">
        <p class="kpi-title">{{ card.title }}</p>
        <h2 class="kpi-value">{{ card.value }}</h2>
        <div class="kpi-change" [class.positive]="card.change > 0" [class.negative]="card.change < 0">
          <span class="material-icons arrow">{{ card.change >= 0 ? 'arrow_upward' : 'arrow_downward' }}</span>
          <span>{{ card.change > 0 ? '+' : '' }}{{ card.change }}% {{ card.changeLabel }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .kpi-card {
      background: var(--bg-card);
      border-radius: var(--radius);
      border: 1px solid var(--border);
      box-shadow: var(--shadow-sm);
      padding: 20px 24px;
      display: flex;
      gap: 16px;
      align-items: flex-start;
      transition: box-shadow 0.2s, transform 0.2s;
      cursor: default;

      &:hover {
        box-shadow: var(--shadow-md);
        transform: translateY(-2px);
      }
    }

    .kpi-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;

      .material-icons { font-size: 22px; }
    }

    .kpi-content { flex: 1; }

    .kpi-title {
      font-size: 13px;
      color: var(--text-secondary);
      font-weight: 500;
      margin-bottom: 4px;
    }

    .kpi-value {
      font-size: 26px;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 6px;
      line-height: 1.2;
    }

    .kpi-change {
      display: flex;
      align-items: center;
      gap: 2px;
      font-size: 12px;
      font-weight: 500;

      .material-icons.arrow { font-size: 14px; }

      &.positive { color: #16a34a; }
      &.negative { color: #dc2626; }
    }
  `]
})
export class KpiCardComponent {
  @Input() card!: KpiCard;
}
