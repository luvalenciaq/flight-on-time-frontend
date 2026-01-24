export const Navbar = () => {
  const toggleDark = () => {
    document.documentElement.classList.toggle("dark");
  };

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

        {/* CENTRO — NAV (solo visual) */}
        <nav className="hidden md:flex items-center gap-14 text-sm font-medium">
          <span className="text-muted-gray cursor-default">Gestión de Vuelos</span>

          {/* ACTIVO */}
          <span className="text-primary font-bold border-b-2 border-primary pb-1 cursor-default">
            Riesgo de Retraso
          </span>

          <span className="text-muted-gray cursor-default">Operación</span>

          <span className="text-muted-gray cursor-default">Reportes</span>
        </nav>

        {/* DERECHA — USUARIO */}
        <div className="flex items-center gap-4">
          {/* DARK MODE */}
          <button
            onClick={toggleDark}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-border-gray/40 hover:bg-border-gray/10 transition"
          >
            <span className="material-symbols-outlined text-lg">dark_mode</span>
          </button>

          {/* USER */}
          <div className="flex items-center gap-3 pl-4 border-l border-border-gray/30">
            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
              A
            </div>
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-sm font-semibold">Admin</span>
              <span className="text-xs text-muted-gray"></span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
