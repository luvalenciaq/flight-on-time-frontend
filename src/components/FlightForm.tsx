import { useState } from "react";
import airlines from "../data/airlines.json";
import originAirports from "../data/airports-origin.json";
import destinationAirports from "../data/airports-destination.json";
import { FlightInfo } from "../types/flight";
import { PredictionResponse } from "../types/prediction";

import { AirportAutocomplete } from "./AirportAutocomplete";
import { useFlightForm } from "../hooks/useFlightForm";

interface Props {
  onResult: (prediction: PredictionResponse, flight: FlightInfo) => void;
}

export const FlightForm = ({ onResult }: Props) => {
  const { form, errors, updateField, validate, reset, buildPayload } =
    useFlightForm();

  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      setLoading(true);

      const payload = buildPayload();

      console.log("📦 Payload enviado:", payload);

      /* 🔴🔴🔴 CONFIGURA TU API AQUÍ 🔴🔴🔴 */
      const response = await fetch(
        "http://localhost:8080/predict/detailed", // ⬅️ CAMBIAR
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Error al calcular la predicción");
      }

      const data = await response.json();
      console.log("📥 Respuesta backend:", data);
      onResult(data, {
  aerolinea: form.airline,
  origen: form.origin,
  destino: form.destination,
  fecha_partida: form.dateTime,
});

      reset(); // limpia todo ✔
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
      }}
    >
      {/* ERRORES */}
      {errors.length > 0 && (
        <div className="lg:col-span-4 mb-6 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-600">
          {errors.map((err) => (
            <p key={err}>• {err}</p>
          ))}
        </div>
      )}

      {/* AEROLÍNEA */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-bold uppercase tracking-widest text-accent-blue">
          Aerolínea operadora
        </label>

        <select
          value={form.airline}
          onChange={(e) => updateField("airline", e.target.value)}
          className="w-full h-14 rounded-lg border border-border-gray px-3"
        >
          <option value="">Selecciona aerolínea</option>
          {airlines.map((a) => (
            <option key={a.code} value={a.code}>
              {a.name}
            </option>
          ))}
        </select>
      </div>

      {/* ORIGEN */}
      <div className="flex flex-col gap-2">
        <AirportAutocomplete
          label="Aeropuerto de origen"
          airports={originAirports}
          value={form.origin}
          onSelect={(iata) => updateField("origin", iata)}
        />
      </div>

      {/* DESTINO */}
      <div className="flex flex-col gap-2">
        <AirportAutocomplete
          label="Aeropuerto de destino"
          airports={destinationAirports}
          value={form.destination}
          onSelect={(iata) => updateField("destination", iata)}
        />
      </div>

      {/* FECHA */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-bold uppercase tracking-widest text-accent-blue">
          Fecha programada
        </label>

        <input
          type="datetime-local"
          value={form.dateTime}
          onChange={(e) => updateField("dateTime", e.target.value)}
          className="w-full h-14 rounded-lg border border-border-gray px-4"
        />
      </div>

      {/* BOTÓN */}
      <div className="lg:col-span-4 flex justify-end mt-4">
        <button
          type="submit"
          disabled={loading}
          className="min-w-[240px] h-14 bg-primary text-white font-bold rounded-lg"
        >
          {loading ? "Ejecutando..." : "EJECUTAR ANÁLISIS"}
        </button>
      </div>
    </form>
  );
};
