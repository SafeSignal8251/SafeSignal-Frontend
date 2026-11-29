import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { AuthService } from '../../../services/auth-service';
import { CerrarSesionDialogComponent } from '../cerrar-sesion-dialog-component/cerrar-sesion-dialog-component';
import { I18nService } from '../../../services/i18n-service';
import { SelectorIdiomaComponent } from '../selector-idioma-component/selector-idioma-component';

@Component({
  imports: [SelectorIdiomaComponent, RouterLink, RouterLinkActive, MatIcon],
  selector: 'app-nav-admin-component',
  styleUrl: './nav-admin-component.css',
  templateUrl: './nav-admin-component.html',
})
export class NavAdminComponent {
  i18n: I18nService = inject(I18nService);

  auth: AuthService = inject(AuthService);
  router: Router = inject(Router);
  dialog: MatDialog = inject(MatDialog);

  nombre: string = this.auth.nombreCompleto();
  inicial: string = this.nombre.charAt(0).toUpperCase();

  items = [
    { ruta: '/admin/dashboard', texto: 'Dashboard', clave: 'nav.dashboard', icono: 'dashboard' },
    { ruta: '/admin/usuarios', texto: 'Gestión de Usuarios', clave: 'nav.usuarios', icono: 'group' },
    { ruta: '/admin/moderacion', texto: 'Moderación Reportes', clave: 'nav.moderacion', icono: 'gavel' },
    { ruta: '/admin/umbrales', texto: 'Umbrales de Riesgo', clave: 'nav.umbrales', icono: 'tune' },
    { ruta: '/admin/estadisticas', texto: 'Estadísticas Globales', clave: 'nav.estadGlobales', icono: 'monitoring' },
    { ruta: '/admin/comunicacion', texto: 'Centro de comunicación', clave: 'nav.comunicacion', icono: 'campaign' },
  ];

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
