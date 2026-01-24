export type FlightStatus = "PUNTUAL" | "RETRASADO";

export interface Flight {
  nombre_aerolinea: string;
  nombre_aeropuerto_origen: string;
  nombre_aeropuerto_destino: string;
  fecha_partida: string; // ISO
  prevision: FlightStatus;
}

