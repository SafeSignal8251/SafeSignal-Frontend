import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { I18nService } from '../../../services/i18n-service';
import { SelectorIdiomaComponent } from '../selector-idioma-component/selector-idioma-component';

@Component({
  imports: [SelectorIdiomaComponent, RouterLink, MatIcon],
  selector: 'app-publico-header-component',
  styleUrl: './publico-header-component.css',
  templateUrl: './publico-header-component.html',
})
export class PublicoHeaderComponent {
  i18n: I18nService = inject(I18nService);
}
