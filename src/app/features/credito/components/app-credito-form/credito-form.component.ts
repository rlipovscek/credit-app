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
  templateUrl: './credito-form.component.html'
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
