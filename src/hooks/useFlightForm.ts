
import { useState } from "react";

/* =======================
   TIPOS
======================= */

export interface FlightFormData {
  airline: string;       // IB
  origin: string;        // MAD
  destination: string;   // JFK
  dateTime: string;      // ISO string
}

/* =======================
   HOOK
======================= */

export const useFlightForm = () => {
  const [form, setForm] = useState<FlightFormData>({
    airline: "",
    origin: "",
    destination: "",
    dateTime: "",
  });

  const [errors, setErrors] = useState<string[]>([]);

  /* =======================
     UPDATE GENÉRICO
  ======================= */

  const updateField = (
    field: keyof FlightFormData,
    value: string
  ) => {
    setForm(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  /* =======================
     VALIDACIONES FRONT
  ======================= */

  const validate = (): boolean => {
    const newErrors: string[] = [];

    if (!form.airline) {
      newErrors.push("Debes seleccionar una aerolínea.");
    }

    if (!form.origin) {
      newErrors.push("Debes seleccionar un aeropuerto de origen.");
    }

    if (!form.destination) {
      newErrors.push("Debes seleccionar un aeropuerto de destino.");
    }

    if (form.origin && form.destination && form.origin === form.destination) {
      newErrors.push("El origen y el destino no pueden ser el mismo.");
    }

    if (!form.dateTime) {
      newErrors.push("Debes seleccionar una fecha y hora.");
    } else {
      const selectedDate = new Date(form.dateTime);
      const now = new Date();

      if (selectedDate <= now) {
        newErrors.push("La fecha del vuelo debe ser futura.");
      }
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  /* =======================
     RESET COMPLETO
  ======================= */

  const reset = () => {
    setForm({
      airline: "",
      origin: "",
      destination: "",
      dateTime: "",
    });
    setErrors([]);
  };

  /* =======================
     PAYLOAD PARA API
     (opcional pero PRO)
  ======================= */

  const buildPayload = () => ({
  aerolinea: form.airline,
  origen: form.origin,
  destino: form.destination,
  fecha_partida: form.dateTime,
});


  return {
    form,
    errors,
    updateField,
    validate,
    reset,
    buildPayload,
  };
};
