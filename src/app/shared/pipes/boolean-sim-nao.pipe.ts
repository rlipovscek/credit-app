import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'booleanSimNao',
  standalone: true
})
export class BooleanSimNaoPipe implements PipeTransform {
  transform(value: boolean | null | undefined): string {
    return value ? 'Sim' : 'Não';
  }
}
