import { useMemo } from "react";
import { useFlights } from "../hooks/useFlightHistory";
import { groupFlightsByDate } from "../utils/flightGrouping";
import { FlightDayGroup } from "../components/FlightDayGroup";

export default function FlightsPage() {
  const { flights, loading, error } = useFlights();

  const flightsByDate = useMemo(
    () => groupFlightsByDate(flights),
    [flights]
  );

  if (loading) return <p>Cargando vuelos...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="flex flex-col gap-10">
      {Object.entries(flightsByDate).map(([date, flights]) => (
        <FlightDayGroup
          key={date}
          date={date}
          flights={flights}
        />
      ))}
    </div>
  );
}

