import { useEffect, useState } from "react";
import { getFlights } from "../service/FlightService";
import { Flight } from "../types/flight-history";

export function useFlights() {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getFlights()
      .then(setFlights)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { flights, loading, error };
}
