export const Footer = () => {
  return (
    <footer className="mt-24 border-t border-border-gray bg-white dark:bg-background-dark py-12">
      <div className="max-w-[960px] mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">

        {/* BLOQUE IZQUIERDO — TECNOLOGÍA */}
        <div className="flex flex-col gap-2 text-center md:text-left">
          <h4 className="text-sm font-black uppercase tracking-widest text-primary">
            HACKATON 2026 - GRUPO 06 DATA SCIENCE
          </h4>
          <p className="text-xs text-background-dark leading-relaxed max-w-md">
            Plataforma basada en un modelo predictivo entrenado con datos
            históricos de vuelos, expuesto mediante una API REST e integrado
            con servicios externos de clima para el análisis operativo.
          </p>
        </div>

        {/* BLOQUE DERECHO — LEGAL */}
        <div className="text-[10px] text-main font-semibold tracking-wider uppercase text-center md:text-right max-w-xs">
          Uso interno para análisis operativo.  
          Las predicciones no garantizan resultados reales.
          <br />
          © 2026 FlightOnTime OPS. All rights reserved.
        </div>

      </div>
    </footer>
  );
};





