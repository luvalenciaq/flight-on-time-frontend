import { Flight } from "../types/flight-history";

/**
 * Agrupa vuelos por fecha (YYYY-MM-DD)
 * Clave para visión operativa diaria
 */
export function groupFlightsByDate(
  flights: Flight[]
): Record<string, Flight[]> {
  return flights.reduce((acc, flight) => {
    const dateKey = flight.fecha_partida.split("T")[0];

    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }

    acc[dateKey].push(flight);

    return acc;
  }, {} as Record<string, Flight[]>);
}
