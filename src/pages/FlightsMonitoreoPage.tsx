import FlightsPage from "../pages/FlightsPage"

export default function FlightsMonitorPage() {
  return (
    <div className="max-w-[1100px] mx-auto mt-16">
      <h1 className="text-2xl font-black mb-2">
        Monitoreo Operativo de Vuelos
      </h1>

      <p className="text-muted mb-8">
        Visualización histórica de vuelos consultados para apoyo a decisiones operativas.
      </p>

      <FlightsPage />
    </div>
  );
}
