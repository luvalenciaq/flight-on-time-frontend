import { useState } from "react";
import { FlightForm } from "../components/FlightForm";
import { PredictionCard } from "../components/PredictionCard";
import { CloudSun } from "lucide-react";
import { PredictionResponse } from "../types/prediction";

interface FlightInfo {
  aerolinea: string;
  origen: string;
  destino: string;
  fecha_partida: string;
}

const Home = () => {
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [flight, setFlight] = useState<FlightInfo | null>(null);

  return (
    <div className="max-w-[960px] mx-auto mt-20">
      {/* TÍTULO */}
      <div className="mb-10">
        <h1 className="text-3xl font-black uppercase tracking-tight mb-4">
          Evaluación de Riesgo de Retraso de Vuelo
        </h1>
        <p className="text-accent-blue text-lg font-medium">
          Análisis predictivo para apoyar la planificación operativa.
        </p>
        <div className="flex items-center gap-2 text-muted mt-4">
        <CloudSun className="font-bold text-primary" size={20} />
        <span className="text-sm">Datos meteorológicos procesados en tiempo real</span>
      </div>
      </div>
      

      {/* FORM */}
      <div className="bg-white dark:bg-[#1f2029] rounded-xl border border-border-gray/30 shadow-lg p-8 mb-10">
        <div className="flex items-center gap-3 mb-8">
          <h3 className="text-xl font-bold">Realizar búsqueda</h3>
        </div>

        <FlightForm
          onResult={(predictionResponse, flightData) => {
            setPrediction(predictionResponse);
            setFlight(flightData);
          }}
        />
      </div>

      {/* RESULTADO */}
      {prediction && flight && (
        <section className="bg-white dark:bg-[#1f2029] rounded-xl border border-border-gray/30 shadow-lg p-8 mb-10">
          <PredictionCard prediction={prediction} flight={flight} />
        </section>
      )}
    </div>
  );
};

export default Home;