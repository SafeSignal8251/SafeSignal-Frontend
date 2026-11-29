import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { AuthService } from '../../../services/auth-service';
import { CerrarSesionDialogComponent } from '../cerrar-sesion-dialog-component/cerrar-sesion-dialog-component';
import { I18nService } from '../../../services/i18n-service';
import { SelectorIdiomaComponent } from '../selector-idioma-component/selector-idioma-component';

@Component({
  imports: [SelectorIdiomaComponent, RouterLink, RouterLinkActive, MatButton, MatIcon],
  selector: 'app-nav-cliente-component',
  styleUrl: './nav-cliente-component.css',
  templateUrl: './nav-cliente-component.html',
})
export class NavClienteComponent {
  i18n: I18nService = inject(I18nService);

  auth: AuthService = inject(AuthService);
  router: Router = inject(Router);
  dialog: MatDialog = inject(MatDialog);

  nombre: string = this.auth.nombreCompleto();
  inicial: string = this.nombre.charAt(0).toUpperCase();

  items = [
    { ruta: '/dashboard', texto: 'Dashboard', clave: 'nav.dashboard', icono: 'dashboard' },
    { ruta: '/mapa-riesgo', texto: 'Mapa de Riesgo', clave: 'nav.mapa', icono: 'map' },
    { ruta: '/historial', texto: 'Historial', clave: 'nav.historial', icono: 'history' },
    { ruta: '/reportes', texto: 'Reportes', clave: 'nav.reportes', icono: 'description' },
    { ruta: '/estadisticas', texto: 'Estadísticas', clave: 'nav.estadisticas', icono: 'bar_chart' },
    { ruta: '/configuracion', texto: 'Configuración', clave: 'nav.configuracion', icono: 'settings' },
  ];

  // Lleva al dashboard y abre el diálogo de confirmación del SOS
  emergencia() {
    this.router.navigate(['/dashboard'], { queryParams: { sos: 1 } });
  }

  cerrarSesion() {
    this.dialog
      .open(CerrarSesionDialogComponent, { width: '440px' })
      .afterClosed()
      .subscribe((confirmado) => {
        if (confirmado) {
          this.auth.logout();
          this.router.navigate(['/login']);
        }
      });
  }
}
