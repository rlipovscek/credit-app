import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex items-center justify-center py-6">
      <div
        class="h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-gray-700"
        aria-label="Loading"
      ></div>
    </div>
  `
})
export class LoadingComponent {}
