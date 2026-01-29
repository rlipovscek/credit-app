import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Credito } from '../../../core/models/credito.model';

@Component({
  selector: 'app-credito-table',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="hidden md:block overflow-auto rounded-2xl border">
      <table class="min-w-[980px] w-full text-sm">
        <thead class="bg-gray-50">
          <tr class="text-left">
            <th class="px-4 py-3 font-semibold">Crédito</th>
            <th class="px-4 py-3 font-semibold">NFS-e</th>
            <th class="px-4 py-3 font-semibold">Constituição</th>
            <th class="px-4 py-3 font-semibold">Tipo</th>
            <th class="px-4 py-3 font-semibold">Simples</th>
            <th class="px-4 py-3 font-semibold text-right">ISSQN</th>
            <th class="px-4 py-3 font-semibold text-right">Alíquota</th>
            <th class="px-4 py-3 font-semibold text-right">Faturado</th>
            <th class="px-4 py-3 font-semibold text-right">Dedução</th>
            <th class="px-4 py-3 font-semibold text-right">Base</th>
          </tr>
        </thead>

        <tbody>
          <tr *ngFor="let c of creditos" class="border-t">
            <td class="px-4 py-3">{{ c.numeroCredito }}</td>
            <td class="px-4 py-3">{{ c.numeroNfse }}</td>
            <td class="px-4 py-3">{{ c.dataConstituicao }}</td>
            <td class="px-4 py-3">{{ c.tipoCredito }}</td>
            <td class="px-4 py-3">{{ c.simplesNacional }}</td>
            <td class="px-4 py-3 text-right">{{ c.valorIssqn | number:'1.2-2' }}</td>
            <td class="px-4 py-3 text-right">{{ c.aliquota | number:'1.2-2' }}</td>
            <td class="px-4 py-3 text-right">{{ c.valorFaturado | number:'1.2-2' }}</td>
            <td class="px-4 py-3 text-right">{{ c.valorDeducao | number:'1.2-2' }}</td>
            <td class="px-4 py-3 text-right">{{ c.baseCalculo | number:'1.2-2' }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="md:hidden space-y-3">
      <div *ngFor="let c of creditos" class="rounded-2xl border p-4">
        <div class="flex items-center justify-between">
          <div class="text-sm font-semibold">Crédito: {{ c.numeroCredito }}</div>
          <div class="text-xs text-gray-500">NFS-e: {{ c.numeroNfse }}</div>
        </div>

        <div class="mt-3 grid grid-cols-2 gap-2 text-xs">
          <div><span class="text-gray-500">Data:</span> {{ c.dataConstituicao }}</div>
          <div><span class="text-gray-500">Tipo:</span> {{ c.tipoCredito }}</div>
          <div><span class="text-gray-500">Simples:</span> {{ c.simplesNacional }}</div>
          <div><span class="text-gray-500">Alíquota:</span> {{ c.aliquota | number:'1.2-2' }}</div>
          <div class="col-span-2"><span class="text-gray-500">ISSQN:</span> {{ c.valorIssqn | number:'1.2-2' }}</div>
          <div class="col-span-2"><span class="text-gray-500">Faturado:</span> {{ c.valorFaturado | number:'1.2-2' }}</div>
          <div class="col-span-2"><span class="text-gray-500">Dedução:</span> {{ c.valorDeducao | number:'1.2-2' }}</div>
          <div class="col-span-2"><span class="text-gray-500">Base:</span> {{ c.baseCalculo | number:'1.2-2' }}</div>
        </div>
      </div>
    </div>
  `
})
export class CreditoTableComponent {
  @Input({ required: true }) creditos: Credito[] = [];
}
