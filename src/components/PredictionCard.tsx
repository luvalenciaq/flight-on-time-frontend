import airlines from "../data/airlines.json";
import originAirports from "../data/airports-origin.json";
import destinationAirports from "../data/airports-destination.json";

interface PredictionResponse {
  prevision: string; // viene del backend
  probabilidad: number; // viene entre 0 y 1
}

interface FlightInfo {
  aerolinea: string;
  origen: string;
  destino: string;
  fecha_partida: string;
}

interface Props {
  prediction: PredictionResponse;
  flight: FlightInfo;
}

export const PredictionCard = ({ prediction, flight }: Props) => {
  const percentage = Math.round(prediction.probabilidad * 100);

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - percentage / 100);

  const date = new Date(flight.fecha_partida);

  const airline = airlines.find((a) => a.code === flight.aerolinea);

  const originAirport = originAirports.find((a) => a.iata === flight.origen);
  const destinationAirport = destinationAirports.find(
    (a) => a.iata === flight.destino,
  );

  const isOnTime =
  prediction.prevision.toLowerCase().includes("puntual");

  const statusStyles = isOnTime
  ? {
      badge: "bg-emerald-500/10 text-emerald-600",
      gauge: "text-emerald-600",
    }
  : {
      badge: "bg-rose-500/10 text-rose-600",
      gauge: "text-rose-600",
    };


  return (
    <div className="bg-white dark:bg-[#1f2029] rounded-xl p-8 grid grid-cols-1 md:grid-cols-2 gap-10 shadow-lg">
      {/* IZQUIERDA — GAUGE (TU CÓDIGO) */}
      <div className="flex flex-col items-center gap-4 min-w-[160px]">
        <div className="relative w-40 h-40">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            <circle
              cx="50"
              cy="50"
              r={radius}
              strokeWidth="8"
              fill="transparent"
              className="text-border-gray stroke-current"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className={`${statusStyles.gauge} stroke-current transition-all duration-700`}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-4xl font-black ${statusStyles.gauge}`}>
              {percentage}%
            </span>
            <span className="text-xs font-bold text-accent-blue uppercase">
              Probabilidad
            </span>
          </div>
        </div>

        <span
  className={`inline-block px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest ${statusStyles.badge}`}
>

          {prediction.prevision}
        </span>
      </div>

{/* DERECHA — DATOS DEL VUELO */}
<div className="flex flex-col gap-6 justify-center">

  {/* TÍTULO */}
  <span className="text-xs text-muted uppercase tracking-widest">
    Vuelo seleccionado
  </span>

  {/* RUTA */}
  <div className="flex items-center gap-6 text-primary">
    <div className="flex flex-col items-start">
      <span className="text-2xl font-black">{flight.origen}</span>
      <span className="text-xs text-muted">
        {originAirport?.city}
      </span>
    </div>

    <span className="text-2xl font-bold">→</span>

    <div className="flex flex-col items-start">
      <span className="text-2xl font-black">{flight.destino}</span>
      <span className="text-xs text-muted">
        {destinationAirport?.city}
      </span>
    </div>
  </div>

  {/* AEROLÍNEA */}
  <div className="flex flex-col">
    <span className="text-lg font-black tracking-tight">
      {airline?.name ?? "Aerolínea desconocida"}
      <span className="ml-2 text-sm font-semibold text-muted">
        ({flight.aerolinea})
      </span>
    </span>
  </div>

  {/* FECHA */}
  <span className="text-sm text-muted">
    {date.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })}{" "}
    ·{" "}
    {date.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    })}
  </span>

  {/* ALERTAS OPERATIVAS */}
  {prediction.prevision.toLowerCase().includes("retras") && (
    <div className="flex gap-4 text-xs font-semibold text-rose-500/80">
      <span className="flex items-center gap-1">
        🌧️ Clima adverso
      </span>
      <span className="flex items-center gap-1">
        🚦 Congestión aérea
      </span>
    </div>
  )}
</div>

    </div>
  );
};
