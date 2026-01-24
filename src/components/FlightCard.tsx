import { Flight } from "../types/flight-history";
import { formatHour } from "../utils/date";

export function FlightCard({ flight }: { flight: Flight }) {
  const isDelayed = flight.prevision === "RETRASADO";

  const statusStyles = isDelayed
    ? {
        border: "border-rose-500/30",
        badge: "bg-rose-500/10 text-rose-600",
      }
    : {
        border: "border-emerald-500/30",
        badge: "bg-emerald-500/10 text-emerald-600",
      };

  return (
    <div
  className={`
    group rounded-xl border ${statusStyles.border}
    bg-white dark:bg-[#1f2029]
    px-6 py-4
    grid grid-cols-[1fr_auto_auto] items-center gap-6
    shadow-sm hover:shadow-md transition
    cursor-pointer
  `}
>
  {/* IZQUIERDA — VUELO */}
  <div className="flex flex-col gap-1">
    <span className="text-xs uppercase tracking-widest text-muted">
      Vuelo
    </span>

    <span className="text-lg font-black text-primary">
      {flight.nombre_aerolinea}
    </span>

    <span className="flex items-center gap-4 text-sm text-muted">
      <span>{flight.nombre_aeropuerto_origen}</span>
      <span className="text-xl">→</span>
      <span>{flight.nombre_aeropuerto_destino}</span>
    </span>
  </div>

  {/* HORA */}
  <div className="text-center w-[70px]">
    <p className="text-xs text-muted uppercase">Hora</p>
    <p className="text-sm font-semibold">
      {formatHour(flight.fecha_partida)}
    </p>
  </div>

  {/* DERECHA — ESTADO */}
<div className="flex items-center gap-4">
  <span
    className={`px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest text-center min-w-[120px] ${statusStyles.badge}`}
  >
    {flight.prevision}
  </span>
</div>
</div>
  );
}

