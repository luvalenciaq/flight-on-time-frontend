import { Flight } from "../types/flight-history";

export async function getFlights(): Promise<Flight[]> {
  const response = await fetch("http://localhost:8080/flights");

  if (!response.ok) {
    throw new Error("Error al obtener los vuelos");
  }

  return response.json();
}
