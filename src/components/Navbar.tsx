import { NavLink } from "react-router-dom";
import { useState } from "react"; 

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full border-b border-border-gray/30 bg-white dark:bg-[#1f2029]">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between h-20 px-4">
        
        {/* IZQUIERDA — LOGO */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-primary rounded flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-lg">
              flight_takeoff
            </span>
          </div>
          <h2 className="text-xl font-extrabold uppercase tracking-tight">
            FlightOnTime OPS
          </h2>
        </div>

        {/* CENTRO — NAV (DESKTOP IGUAL QUE ANTES) */}
        <nav className="hidden md:flex items-center gap-14 text-sm font-medium">
          <span className="relative">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `hover:text-primary transition ${
                  isActive ? "text-primary" : "text-muted"
                }`
              }
            >
              Predicción de vuelo
            </NavLink>
          </span>

          <span className="relative">
            <NavLink
              to="/flights"
              className={({ isActive }) =>
                `hover:text-primary transition ${
                  isActive ? "text-primary" : "text-muted"
                }`
              }
            >
              Monitoreo operativo
            </NavLink>
          </span>

          <span className="text-muted-gray cursor-default">Reportes</span>
        </nav>

        {/* DERECHA — USUARIO + MOBILE */}
        <div className="flex items-center gap-4">
          
          {/* DARK MODE (sin cambios) */}
          <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-border-gray/40 hover:bg-border-gray/10 transition">
            <span className="material-symbols-outlined text-lg">dark_mode</span>
          </button>

          {/* USER */}
          <div className="flex items-center gap-3 pl-4 border-l border-border-gray/30">
            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
              A
            </div>
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-sm font-semibold">Admin</span>
            </div>
          </div>

          {/* 🔹 AGREGADO: BOTÓN HAMBURGUESA (solo mobile) */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-border-gray/40"
          >
            <span className="material-symbols-outlined">
              {open ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* 🔹 AGREGADO: MENÚ MOBILE */}
      {open && (
        <nav className="md:hidden border-t border-border-gray/30 bg-white dark:bg-[#1f2029]">
          <div className="flex flex-col px-6 py-4 gap-4 text-sm font-medium">
            <NavLink
              to="/"
              onClick={() => setOpen(false)} // 🔹 cierra menú al navegar
              className={({ isActive }) =>
                isActive ? "text-primary" : "text-muted"
              }
            >
              Predicción de vuelo
            </NavLink>

            <NavLink
              to="/flights"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ? "text-primary" : "text-muted"
              }
            >
              Monitoreo operativo
            </NavLink>

            <span className="text-muted-gray cursor-default">
              Reportes
            </span>
          </div>
        </nav>
      )}
    </header>
  );
};

