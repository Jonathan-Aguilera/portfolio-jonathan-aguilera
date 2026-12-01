import { useEffect, useRef, useState } from 'react';
import {
  getA11yPrefs,
  saveA11yPrefs,
  type FontSize,
} from '../../utils/a11yPrefs';

function PendingBadge() {
  return (
    <span className="inline-block mt-2 text-xs font-medium text-amber-700 dark:text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 rounded-full">
      Aún no habilitado
    </span>
  );
}

const FONT_OPTIONS: { label: string; value: FontSize }[] = [
  { label: 'pequeño', value: 'pequeno' },
  { label: 'mediano', value: 'mediano' },
  { label: 'grande', value: 'grande' },
];

export default function Accesibilidad() {
  // --- Preferencias HABILITADAS (se persisten) ---
  const [tamanoFuente, setTamanoFuente] = useState<FontSize>(
    () => getA11yPrefs().fontSize,
  );
  const [modoOscuroForzado, setModoOscuroForzado] = useState<boolean>(
    () => getA11yPrefs().forceDarkMode,
  );

  // --- Preferencias DESHABILITADAS (sólo visual) ---
  const [reducirMovimiento] = useState(false);
  const [altoContraste] = useState(false);
  const [espaciadoTexto] = useState(false);
  const [subrayadoEnlaces] = useState(false);
  const [resaltadoEnlaces] = useState(false);
  const [cursorGrande] = useState(false);
  const [guiaLectura] = useState(false);

  // Persistir cuando cambien las habilitadas (skip en el primer render,
  // porque ya se aplican al importar el módulo).
  const isFirstRun = useRef(true);
  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    saveA11yPrefs({ fontSize: tamanoFuente, forceDarkMode: modoOscuroForzado });
  }, [tamanoFuente, modoOscuroForzado]);

  return (
    <section className="px-6 py-16 max-w-4xl mx-auto space-y-10">
      <header className="border-b border-theme-border pb-6">
        <h1 className="text-3xl font-bold text-theme-text tracking-tight">Accesibilidad</h1>
        <p className="text-theme-muted mt-2 text-sm">
          Ajusta las opciones de accesibilidad y visualización para mejorar tu experiencia de lectura y navegación. (Simulación)
        </p>
      </header>

      <div className="space-y-8">
        {/* Reducir Movimiento — Deshabilitado */}
        <div className="bg-theme-card backdrop-blur-md p-6 rounded-2xl border border-theme-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-theme-text font-semibold text-lg">Reducir Movimiento</h2>
            <p className="text-theme-muted text-sm">Desactiva o minimiza las animaciones y transiciones de la interfaz.</p>
            <PendingBadge />
          </div>
          <label className="relative inline-flex items-center opacity-60 cursor-not-allowed">
            <input type="checkbox" checked={reducirMovimiento} disabled className="sr-only peer" />
            <div className="w-11 h-6 bg-theme-bg rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-glint"></div>
          </label>
        </div>

        {/* Alto Contraste — Deshabilitado */}
        <div className="bg-theme-card backdrop-blur-md p-6 rounded-2xl border border-theme-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-theme-text font-semibold text-lg">Alto Contraste</h2>
            <p className="text-theme-muted text-sm">Aumenta el contraste de los colores para una mejor legibilidad.</p>
            <PendingBadge />
          </div>
          <label className="relative inline-flex items-center opacity-60 cursor-not-allowed">
            <input type="checkbox" checked={altoContraste} disabled className="sr-only peer" />
            <div className="w-11 h-6 bg-theme-bg rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-glint"></div>
          </label>
        </div>

        {/* Tamaño de Fuente — HABILITADO */}
        <div className="bg-theme-card backdrop-blur-md p-6 rounded-2xl border border-theme-border space-y-4">
          <div>
            <h2 className="text-theme-text font-semibold text-lg">Tamaño de Fuente</h2>
            <p className="text-theme-muted text-sm">Modifica el tamaño general del texto en todo el contenido.</p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {FONT_OPTIONS.map(({ label, value }) => (
              <button
                key={value}
                type="button"
                onClick={() => setTamanoFuente(value)}
                aria-pressed={tamanoFuente === value}
                className={`py-2 px-4 rounded-lg text-sm font-medium capitalize transition-all border ${
                  tamanoFuente === value
                    ? 'bg-glint/10 border-glint text-glint'
                    : 'bg-theme-bg/60 border-theme-border text-theme-muted hover:text-theme-text hover:border-glint/50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Espaciado de Texto — Deshabilitado */}
        <div className="bg-theme-card backdrop-blur-md p-6 rounded-2xl border border-theme-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-theme-text font-semibold text-lg">Espaciado de Texto (Dislexia)</h2>
            <p className="text-theme-muted text-sm">Incrementa el espacio entre líneas y letras para facilitar la lectura.</p>
            <PendingBadge />
          </div>
          <label className="relative inline-flex items-center opacity-60 cursor-not-allowed">
            <input type="checkbox" checked={espaciadoTexto} disabled className="sr-only peer" />
            <div className="w-11 h-6 bg-theme-bg rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-glint"></div>
          </label>
        </div>

        {/* Subrayado de Enlaces — Deshabilitado */}
        <div className="bg-theme-card backdrop-blur-md p-6 rounded-2xl border border-theme-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-theme-text font-semibold text-lg">Subrayado de Enlaces</h2>
            <p className="text-theme-muted text-sm">Mantiene todos los hipervínculos permanentemente subrayados.</p>
            <PendingBadge />
          </div>
          <label className="relative inline-flex items-center opacity-60 cursor-not-allowed">
            <input type="checkbox" checked={subrayadoEnlaces} disabled className="sr-only peer" />
            <div className="w-11 h-6 bg-theme-bg rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-glint"></div>
          </label>
        </div>

        {/* Resaltado de Enlaces — Deshabilitado */}
        <div className="bg-theme-card backdrop-blur-md p-6 rounded-2xl border border-theme-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-theme-text font-semibold text-lg">Resaltado de Enlaces</h2>
            <p className="text-theme-muted text-sm">Resalta visualmente los enlaces para identificarlos con mayor facilidad.</p>
            <PendingBadge />
          </div>
          <label className="relative inline-flex items-center opacity-60 cursor-not-allowed">
            <input type="checkbox" checked={resaltadoEnlaces} disabled className="sr-only peer" />
            <div className="w-11 h-6 bg-theme-bg rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-glint"></div>
          </label>
        </div>

        {/* Cursor Grande — Deshabilitado */}
        <div className="bg-theme-card backdrop-blur-md p-6 rounded-2xl border border-theme-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-theme-text font-semibold text-lg">Cursor Grande</h2>
            <p className="text-theme-muted text-sm">Aumenta el tamaño del cursor para que sea más fácil localizarlo.</p>
            <PendingBadge />
          </div>
          <label className="relative inline-flex items-center opacity-60 cursor-not-allowed">
            <input type="checkbox" checked={cursorGrande} disabled className="sr-only peer" />
            <div className="w-11 h-6 bg-theme-bg rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-glint"></div>
          </label>
        </div>

        {/* Guía de Lectura — Deshabilitado */}
        <div className="bg-theme-card backdrop-blur-md p-6 rounded-2xl border border-theme-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-theme-text font-semibold text-lg">Guía de Lectura</h2>
            <p className="text-theme-muted text-sm">Muestra una guía visual para ayudarte a seguir el texto mientras lees.</p>
            <PendingBadge />
          </div>
          <label className="relative inline-flex items-center opacity-60 cursor-not-allowed">
            <input type="checkbox" checked={guiaLectura} disabled className="sr-only peer" />
            <div className="w-11 h-6 bg-theme-bg rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-glint"></div>
          </label>
        </div>

        {/* Modo Oscuro Forzado — HABILITADO */}
        <div className="bg-theme-card backdrop-blur-md p-6 rounded-2xl border border-theme-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-theme-text font-semibold text-lg">Modo Oscuro Forzado</h2>
            <p className="text-theme-muted text-sm">Mantiene la paleta de colores oscuros sin importar el sistema operativo.</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={modoOscuroForzado}
              onChange={(e) => setModoOscuroForzado(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-theme-bg rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-glint"></div>
          </label>
        </div>
      </div>
    </section>
  );
}