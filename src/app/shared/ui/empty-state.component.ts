import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="rounded-2xl border border-dashed p-6 text-center text-sm text-gray-600">
      <p class="font-medium">{{ title }}</p>
      <p class="mt-1">{{ description }}</p>
    </div>
  `
})
export class EmptyStateComponent {
  @Input() title = 'Nenhum dado encontrado';
  @Input() description = 'Realize uma consulta para visualizar os resultados.';
}
