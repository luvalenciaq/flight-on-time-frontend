import airlines from "../data/airlines.json";
import originAirports from "../data/airports-origin.json";
import destinationAirports from "../data/airports-destination.json";
import { PredictionResponse } from "../types/prediction";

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


  const climate = prediction.clima;

  const hasDetailedClimate =
    climate &&
    (climate.tempRangeF !== 0 ||
      climate.dewpointRangeF !== 0 ||
      climate.hasPrecip === 1 ||
      climate.hasSnow === 1 ||
      climate.highWind === 1);

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - percentage / 100);

  const date = new Date(flight.fecha_partida);

  const airline = airlines.find((a) => a.code === flight.aerolinea);

  const originAirport = originAirports.find((a) => a.iata === flight.origen);
  const destinationAirport = destinationAirports.find(
    (a) => a.iata === flight.destino,
  );

  const isOnTime = prediction.prevision.toLowerCase().includes("puntual");

  const statusStyles = isOnTime
    ? {
        badge: "bg-emerald-500/10 text-emerald-600",
        gauge: "text-emerald-600",
      }
    : {
        badge: "bg-rose-500/10 text-rose-600",
        gauge: "text-rose-600",
      };

  const weatherItems = [
    {
      show: prediction.clima.tempRangeF > 0,
      icon: "thermostat",
      label: `Rango térmico ${prediction.clima.tempRangeF}°F`,
    },
    {
      show: prediction.clima.dewpointRangeF > 0,
      icon: "humidity_percentage",
      label: `Variación humedad ${prediction.clima.dewpointRangeF}°F`,
    },
    {
      show: prediction.clima.hasPrecip === 1,
      icon: "rainy",
      label: "Precipitación prevista",
    },
    {
      show: prediction.clima.hasSnow === 1,
      icon: "ac_unit",
      label: "Posible nieve",
    },
    {
      show: prediction.clima.highWind === 1,
      icon: "air",
      label: "Viento fuerte",
    },
  ];

 return (
      <div className="max-w-5xl mx-auto">
        {/* NUEVA DISTRIBUCIÓN */}
          {/* HEADER CON GAUGE CENTRADO */}
          <div className="p-8 flex flex-col items-center gap-6">
            {/* GAUGE */}
            <div className="relative w-40 h-40">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  strokeWidth="8"
                  fill="transparent"
                  className="text-slate-200 dark:text-slate-700 stroke-current"
                />
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                  className={`${statusStyles.gauge} stroke-current transition-all duration-700`}
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`text-4xl font-black ${statusStyles.gauge}`}>
                  {percentage}%
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Probabilidad
                </span>
              </div>
            </div>

            {/* BADGE DE ESTADO */}
            <span
              className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest ${statusStyles.badge}`}
            >
              {prediction.prevision}
            </span>
          </div>

          {/* BODY CON INFORMACIÓN DEL VUELO */}
          <div className="p-8 space-y-6">
            {/* RUTA */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Ruta
              </span>
              <div className="flex items-center gap-6">
                <div className="flex flex-col items-start">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">
                    {flight.origen}
                  </span>
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {originAirport?.city}
                  </span>
                </div>

                <div className="flex-1 flex items-center justify-center">
                  <div className="h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-600 to-transparent w-full max-w-[100px]"></div>
                  <span className="text-3xl mx-4 text-slate-400 dark:text-slate-500">→</span>
                  <div className="h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-600 to-transparent w-full max-w-[100px]"></div>
                </div>

                <div className="flex flex-col items-end">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">
                    {flight.destino}
                  </span>
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {destinationAirport?.city}
                  </span>
                </div>
              </div>
            </div>

            {/* GRID DE DETALLES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {/* AEROLÍNEA */}
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                  Aerolínea
                </span>
                <span className="text-lg font-bold text-slate-900 dark:text-white">
                  {airline?.name ?? "Aerolínea desconocida"}
                  <span className="ml-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
                    ({flight.aerolinea})
                  </span>
                </span>
              </div>

              {/* FECHA Y HORA */}
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                  Fecha y hora
                </span>
                <span className="text-lg font-semibold text-slate-900 dark:text-white">
                  {date.toLocaleDateString("es-ES", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}{" "}
                  <span className="text-slate-400">·</span>{" "}
                  {date.toLocaleTimeString("es-ES", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>

            {/* CONDICIONES METEOROLÓGICAS */}
            {hasDetailedClimate ? (
              <div className="flex flex-col gap-4 pt-4">
                <span className="text-s font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                  Contexto meteorológico (NOAA)
                </span>

                <div className="flex flex-wrap gap-6">
                  {weatherItems
                    .filter((w) => w.show)
                    .map((w, idx) => (
                      <span
                        key={idx}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg
                           bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 
                           text-xs font-semibold"
                      >
                        <span className="material-symbols-outlined text-base">
                          {w.icon}
                        </span>
                        {w.label}
                      </span>
                    ))}
                </div>

                <span className="text-[14px] text-slate-400 dark:text-slate-500 leading-relaxed">
                  Fuente: NOAA / weather.gov
                </span>
              </div>
            ) : (
              <div className="pt-4">
                <span className="text-xs text-slate-500 dark:text-slate-400 italic">
                  Datos climáticos no disponibles para esta fecha por limitación del proveedor.
                </span>
              </div>
            )}
          </div>
        </div>
  );
}