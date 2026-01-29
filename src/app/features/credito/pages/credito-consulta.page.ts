import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { finalize, map } from 'rxjs/operators';
import { Observable } from 'rxjs';

import { Credito } from '../../../core/models/credito.model';
import { CreditoService } from '../../../core/services/credito.service';
import { CreditoFormComponent, CreditoSearchPayload } from '../components/credito-form.component';
import { CreditoTableComponent } from '../components/credito-table.component';

@Component({
  selector: 'app-credito-consulta-page',
  standalone: true,
  imports: [CommonModule, CreditoFormComponent, CreditoTableComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-6xl p-4 sm:p-6 space-y-6">
      <header class="space-y-1">
        <h1 class="text-xl sm:text-2xl font-semibold">Consulta de Créditos</h1>
        <p class="text-sm text-gray-600">
          Busque por número da NFS-e ou número do crédito e visualize os dados retornados pela API.
        </p>
      </header>

      <section class="rounded-2xl border p-4 sm:p-6">
        <app-credito-form (search)="onSearch($event)"></app-credito-form>
      </section>

      <section class="space-y-3">
        <div *ngIf="loading" class="rounded-2xl border p-4 text-sm">
          Carregando...
        </div>

        <div *ngIf="errorMessage" class="rounded-2xl border p-4 text-sm text-red-700">
          {{ errorMessage }}
        </div>

        <div *ngIf="!loading && !errorMessage && creditos.length === 0" class="rounded-2xl border p-6 text-sm text-gray-600">
          Nenhum resultado para exibir. Faça uma consulta acima.
        </div>

        <app-credito-table
          *ngIf="!loading && !errorMessage && creditos.length > 0"
          [creditos]="creditos"
        ></app-credito-table>
      </section>
    </div>
  `
})
export class CreditoConsultaPage {
  creditos: Credito[] = [];
  loading = false;
  errorMessage: string | null = null;

  constructor(private readonly creditoService: CreditoService) {}

  onSearch(payload: CreditoSearchPayload): void {
    this.loading = true;
    this.errorMessage = null;
    this.creditos = [];

    const request$: Observable<Credito[]> =
      payload.type === 'NFSE'
        ? this.creditoService.getByNumeroNfse(payload.value)
        : this.creditoService.getByNumeroCredito(payload.value).pipe(map((c) => [c]));

    request$
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (items) => {
          this.creditos = items;
        },
        error: (err) => {
          const status = err?.status;

          if (status === 404) {
            this.errorMessage = 'Nenhum crédito encontrado para o número informado.';
            return;
          }

          if (status === 400) {
            this.errorMessage = 'Parâmetro inválido. Verifique o número e tente novamente.';
            return;
          }

          this.errorMessage = 'Erro ao consultar a API. Tente novamente em instantes.';
        }
      });
  }
}
