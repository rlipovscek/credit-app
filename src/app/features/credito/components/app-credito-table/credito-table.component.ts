import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Credito } from '../../../../core/models/credito.model';

@Component({
  selector: 'app-credito-table',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './credito-table.component.html'
})
export class CreditoTableComponent {
  @Input({ required: true }) creditos: Credito[] = [];
}
