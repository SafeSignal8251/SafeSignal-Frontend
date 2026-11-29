import { Component, inject } from '@angular/core';
import { I18nService } from '../../../services/i18n-service';

// Selector de idioma (español / inglés) que se muestra en el menú y en las pantallas públicas
@Component({
  selector: 'app-selector-idioma-component',
  templateUrl: './selector-idioma-component.html',
  styleUrl: './selector-idioma-component.css',
})
export class SelectorIdiomaComponent {
  i18n: I18nService = inject(I18nService);
}
