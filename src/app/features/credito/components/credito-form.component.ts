import { ChangeDetectionStrategy, Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

export type CreditoSearchType = 'NFSE' | 'CREDITO';

export interface CreditoSearchPayload {
  type: CreditoSearchType;
  value: string;
}

@Component({
  selector: 'app-credito-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form class="space-y-4" [formGroup]="form" (ngSubmit)="onSubmit()">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div class="w-full sm:w-56">
          <label class="block text-sm font-medium mb-1">Tipo de consulta</label>
          <select class="w-full rounded-xl border px-3 py-2 outline-none focus:ring" formControlName="type">
            <option value="NFSE">NFS-e</option>
            <option value="CREDITO">Número do crédito</option>
          </select>
        </div>

        <div class="flex-1">
          <label class="block text-sm font-medium mb-1">
            {{ form.value.type === 'NFSE' ? 'Número da NFS-e' : 'Número do crédito' }}
          </label>

          <input
            type="text"
            inputmode="numeric"
            autocomplete="off"
            class="w-full rounded-xl border px-3 py-2 outline-none focus:ring"
            formControlName="value"
            placeholder="Somente números"
            (input)="sanitizeDigits()"
          />

          <p class="mt-1 text-xs text-red-600" *ngIf="form.touched && form.invalid">
            Informe um número válido.
          </p>
        </div>

        <div class="sm:w-40">
          <button
            type="submit"
            class="w-full rounded-xl px-4 py-2 font-medium border shadow-sm disabled:opacity-50"
            [disabled]="form.invalid"
          >
            Consultar
          </button>
        </div>
      </div>
    </form>
  `
})
export class CreditoFormComponent {
  @Output() readonly search = new EventEmitter<CreditoSearchPayload>();

  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.group({
    type: this.fb.nonNullable.control<CreditoSearchType>('NFSE'),
    value: this.fb.nonNullable.control('', [Validators.required, Validators.pattern(/^\d+$/)])
  });

  sanitizeDigits(): void {
    const raw = this.form.controls.value.value;
    const onlyDigits = raw.replace(/\D/g, '');
    if (raw !== onlyDigits) this.form.controls.value.setValue(onlyDigits);
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.search.emit({
      type: this.form.controls.type.value,
      value: this.form.controls.value.value.trim()
    });
  }
}
