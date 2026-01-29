import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { finalize, map } from 'rxjs/operators';
import { Observable } from 'rxjs';

import { Credito } from '../../../../core/models/credito.model';
import { CreditoService } from '../../../../core/services/credito.service';
import { CreditoFormComponent, CreditoSearchPayload } from '../../components/app-credito-form/credito-form.component';
import { CreditoTableComponent } from '../../components/app-credito-table/credito-table.component';

@Component({
  selector: 'app-credito-consulta-page',
  standalone: true,
  imports: [CommonModule, CreditoFormComponent, CreditoTableComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './credito-consulta.page.html'
})
export class CreditoConsultaPage {
  creditos: Credito[] = [];
  loading = false;
  errorMessage: string | null = null;

  constructor(private readonly creditoService: CreditoService,  private readonly cdr: ChangeDetectorRef) { }

  onSearch(payload: CreditoSearchPayload): void {
    this.loading = true;
    this.errorMessage = null;
    this.creditos = [];

    const request$: Observable<Credito[]> =
      payload.type === 'NFSE'
        ? this.creditoService.getByNumeroNfse(payload.value)
        : this.creditoService.getByNumeroCredito(payload.value).pipe(map((c) => [c]));

    request$
      .pipe(finalize(() => {
        this.loading = false;
        this.cdr.markForCheck();
      }))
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
