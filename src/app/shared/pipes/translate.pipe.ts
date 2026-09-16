import { Pipe, PipeTransform, inject } from '@angular/core';
import { LanguageService } from '../../services/language.service';

@Pipe({
  name: 'translate',
  standalone: true,
  pure: false // impure so it immediately re-renders whenever language signal updates
})
export class TranslatePipe implements PipeTransform {
  private langService = inject(LanguageService);

  transform(key: string, fallback?: string): string {
    return this.langService.t(key, fallback);
  }
}
