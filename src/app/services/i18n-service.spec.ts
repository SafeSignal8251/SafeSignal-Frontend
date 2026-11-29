import { beforeEach, describe, expect, it } from 'vitest';
import { I18nService } from './i18n-service';
import { TEXTOS } from '../core/textos';

// Pruebas de internacionalización: español por defecto, cambio a inglés y respaldo cuando falta un texto
describe('I18nService', () => {
  beforeEach(() => {
    try {
      localStorage.removeItem('idioma');
    } catch {
      // sin almacenamiento
    }
  });

  it('empieza en español y conserva los textos originales de la aplicación', () => {
    const i18n = new I18nService();
    expect(i18n.idioma()).toBe('es');
    expect(i18n.t('nav.mapa')).toBe('Mapa de Riesgo');
    expect(i18n.t('dash.activarMonitoreo')).toBe('Activar Monitoreo');
  });

  it('cambia a inglés, lo recuerda y actualiza el atributo lang del documento', () => {
    const i18n = new I18nService();
    i18n.cambiar('en');
    expect(i18n.t('nav.mapa')).toBe('Risk Map');
    expect(i18n.t('login.olvido')).toBe('Forgot your password?');
    expect(document.documentElement.lang).toBe('en');
    expect(new I18nService().idioma()).toBe('en'); // un servicio nuevo lee el idioma guardado
    i18n.cambiar('es');
    expect(document.documentElement.lang).toBe('es-419');
  });

  it('si una clave no existe devuelve la propia clave', () => {
    expect(new I18nService().t('no.existe')).toBe('no.existe');
  });

  it('todas las claves del español tienen traducción al inglés y viceversa', () => {
    expect(Object.keys(TEXTOS.en).sort()).toEqual(Object.keys(TEXTOS.es).sort());
  });
});
