import { Service, signal } from '@angular/core';
import { Idioma, TEXTOS } from '../core/textos';

const CLAVE_IDIOMA = 'idioma';

// Internacionalización (i18n): idioma actual de la interfaz y traducción de textos por clave.
// Si falta una traducción se usa el español y, si tampoco existe, la propia clave.
@Service()
export class I18nService {
  readonly idioma = signal<Idioma>(this.leerGuardado());

  constructor() {
    this.aplicarAlDocumento(this.idioma());
  }

  // Los templates llaman a t(): al leer la señal del idioma, se vuelven a pintar cuando este cambia
  t(clave: string): string {
    return TEXTOS[this.idioma()][clave] ?? TEXTOS.es[clave] ?? clave;
  }

  cambiar(idioma: Idioma) {
    this.idioma.set(idioma);
    try {
      localStorage.setItem(CLAVE_IDIOMA, idioma);
    } catch {
      // sin almacenamiento (por ejemplo, ventana privada): el idioma solo dura mientras la página esté abierta
    }
    this.aplicarAlDocumento(idioma);
  }

  private leerGuardado(): Idioma {
    try {
      const g = localStorage.getItem(CLAVE_IDIOMA);
      return g === 'en' ? 'en' : 'es';
    } catch {
      return 'es';
    }
  }

  // El atributo lang del documento permite que los lectores de pantalla usen la pronunciación correcta
  private aplicarAlDocumento(idioma: Idioma) {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = idioma === 'en' ? 'en' : 'es-419';
    }
  }
}
