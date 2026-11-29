import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { SugerenciaIa } from '../model/sugerencia-ia';

// Funciones de inteligencia artificial del backend (la clave de Gemini vive solo en el servidor)
@Service()
export class IaService {
  private httpClient: HttpClient = inject(HttpClient);
  private url = environment.apiURL + '/ia';

  // Sugiere el tipo de incidente y el nivel de riesgo a partir de la descripción del reporte
  clasificarReporte(descripcion: string): Observable<SugerenciaIa> {
    return this.httpClient.post<SugerenciaIa>(this.url + '/clasificar-reporte', { descripcion });
  }
}
