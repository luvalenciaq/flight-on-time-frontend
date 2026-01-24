import { useEffect, useState } from "react";

interface Airport {
  iata: string;
  city: string;
  name: string;
}

interface Props {
  label: string;
  icon?: string;
  airports: Airport[];
  value: string; // IATA desde el form
  onSelect: (iata: string) => void;
}

export const AirportAutocomplete = ({
  label,
  airports,
  value,
  onSelect,
}: Props) => {
  /* ===============================
     1️⃣ ESTADOS INTERNOS
     =============================== */
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  /* ===============================
     2️⃣ SINCRONIZAR CUANDO EL FORM SE LIMPIA
     ⚠️ AQUÍ NO SE SETEA EL IATA COMO TEXTO
     =============================== */
  useEffect(() => {
    if (!value) {
      setQuery("");
      setOpen(false);
    }
  }, [value]);

  /* ===============================
     3️⃣ FILTRADO
     =============================== */
  const filtered = airports.filter(a =>
    `${a.city} ${a.name} ${a.iata}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  /* ===============================
     4️⃣ CUANDO EL USUARIO ESCRIBE O BORRA
     🔑 ESTA FUNCIÓN EVITA EL LOOP
     =============================== */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setQuery(text);
    setOpen(true);

    // 🔥 ESTA LÍNEA ROMPE EL LOOP
    if (text === "") {
      onSelect(""); // limpia el valor del form
    }
  };

  /* ===============================
     5️⃣ CUANDO SE SELECCIONA UN AEROPUERTO
     =============================== */
  const handleSelect = (airport: Airport) => {
    setQuery(`${airport.city} (${airport.iata})`);
    setOpen(false);
    onSelect(airport.iata);
  };

  /* ===============================
     6️⃣ RENDER
     =============================== */
  return (
    <div className="relative">
      <label className="text-xs font-bold uppercase tracking-widest text-accent-blue">
        {label}
      </label>

      <input
        type="text"
        value={query}
        onChange={handleChange}
        onFocus={() => setOpen(true)}
        placeholder="Ingrese ciudad o código"
        className="w-full h-14 rounded-lg border border-border-gray px-3"
      />

      {open && filtered.length > 0 && (
        <ul className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-lg border bg-white shadow">
          {filtered.map(a => (
            <li
              key={a.iata}
              onClick={() => handleSelect(a)}
              className="cursor-pointer px-4 py-3 hover:bg-gray-100"
            >
              <strong>{a.city}</strong> — {a.name} ({a.iata})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

