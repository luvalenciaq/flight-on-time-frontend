import { Flight } from "../types/flight-history";
import { FlightCard } from "../components/FlightCard";

interface Props {
  date: string;
  flights: Flight[];
}

export function FlightDayGroup({ date, flights }: Props) {
  return (
    <section className="space-y-4">
      <h3 className="text-lg font-bold">
        {new Date(date).toLocaleDateString()}
      </h3>

      <div className="grid gap-4">
        {flights.map((flight, index) => (
          <FlightCard key={index} flight={flight} />
        ))}
      </div>
    </section>
  );
}
