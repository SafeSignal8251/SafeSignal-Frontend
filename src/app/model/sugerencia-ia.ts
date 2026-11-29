// Respuesta de POST /api/ia/clasificar-reporte
export interface SugerenciaIa {
  tipo_incidente: string;
  nivel_riesgo: string; // BAJO, MEDIO o ALTO
  motivo: string;
  fuente: string; // GEMINI (modelo de IA externo) o REGLAS (respaldo propio)
}
