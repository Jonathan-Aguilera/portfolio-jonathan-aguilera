import { useState } from 'react';
import { Link } from 'react-router-dom';

function PendingBadge() {
  return (
    <span className="inline-block mt-2 text-xs font-medium text-amber-700 dark:text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 rounded-full">
      Aún no habilitado
    </span>
  );
}

export default function Configuracion() {
  const [idioma] = useState('es');
  const [ahorroBateria] = useState(false);
  const [sensibilidad] = useState('medio');
  const [notificaciones] = useState(true);

  return (
    <section className="px-6 py-16 max-w-4xl mx-auto space-y-10">
      <header className="border-b border-theme-border pb-6">
        <h1 className="text-3xl font-bold text-theme-text tracking-tight">Configuración</h1>
        <p className="text-theme-muted mt-2 text-sm">
          Personaliza las preferencias generales de la aplicación y tu experiencia de navegación. (Simulación)
        </p>
      </header>

      <div className="space-y-8">
        {/* Idioma — Deshabilitado */}
        <div className="bg-theme-card backdrop-blur-md p-6 rounded-2xl border border-theme-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-theme-text font-semibold text-lg">Idioma</h2>
            <p className="text-theme-muted text-sm">Selecciona el idioma de la interfaz del portafolio.</p>
            <PendingBadge />
          </div>
          <select
            value={idioma}
            disabled
            aria-disabled="true"
            className="px-4 py-2 rounded-lg bg-theme-bg/60 border border-theme-border text-theme-text text-sm focus:outline-none transition-all opacity-60 cursor-not-allowed"
          >
            <option value="es">Español (ES)</option>
            <option value="en">English (EN)</option>
          </select>
        </div>

        {/* Cookies — Deshabilitado */}
        <div className="bg-theme-card backdrop-blur-md p-6 rounded-2xl border border-theme-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-theme-text font-semibold text-lg">Privacidad y Cookies</h2>
            <p className="text-theme-muted text-sm">Gestiona tus preferencias de rastreo y almacenamiento local.</p>
            <PendingBadge />
          </div>
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="px-4 py-2 rounded-lg bg-theme-bg/50 text-glint font-medium text-sm transition-all border border-theme-border opacity-60 cursor-not-allowed"
          >
            Gestionar Preferencias
          </button>
        </div>

        {/* Ahorro de batería — Deshabilitado */}
        <div className="bg-theme-card backdrop-blur-md p-6 rounded-2xl border border-theme-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-theme-text font-semibold text-lg">Ahorro de Batería</h2>
            <p className="text-theme-muted text-sm">Reduce animaciones pesadas y efectos visuales complejos.</p>
            <PendingBadge />
          </div>
          <label className="relative inline-flex items-center opacity-60 cursor-not-allowed">
            <input
              type="checkbox"
              checked={ahorroBateria}
              disabled
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-theme-bg rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-glint"></div>
          </label>
        </div>

        {/* Sensibilidad — Deshabilitado */}
        <div className="bg-theme-card backdrop-blur-md p-6 rounded-2xl border border-theme-border space-y-4">
          <div>
            <h2 className="text-theme-text font-semibold text-lg">Sensibilidad de Interacción</h2>
            <p className="text-theme-muted text-sm">Ajusta la velocidad de respuesta de las transiciones y efectos.</p>
            <PendingBadge />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {['bajo', 'medio', 'alto'].map((nivel) => (
              <button
                key={nivel}
                type="button"
                disabled
                aria-disabled="true"
                className={`py-2 px-4 rounded-lg text-sm font-medium capitalize transition-all border opacity-60 cursor-not-allowed ${
                  sensibilidad === nivel
                    ? 'bg-glint/10 border-glint text-glint'
                    : 'bg-theme-bg/60 border-theme-border text-theme-muted'
                }`}
              >
                {nivel}
              </button>
            ))}
          </div>
        </div>

        {/* Notificaciones — Deshabilitado */}
        <div className="bg-theme-card backdrop-blur-md p-6 rounded-2xl border border-theme-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-theme-text font-semibold text-lg">Notificaciones del Sistema</h2>
            <p className="text-theme-muted text-sm">Recibe alertas sobre actualizaciones y nuevos posts del portafolio.</p>
            <PendingBadge />
          </div>
          <label className="relative inline-flex items-center opacity-60 cursor-not-allowed">
            <input
              type="checkbox"
              checked={notificaciones}
              disabled
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-theme-bg rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-glint"></div>
          </label>
        </div>

        {/* Acerca de — HABILITADO */}
        <div className="bg-theme-card backdrop-blur-md p-6 rounded-2xl border border-theme-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-theme-text font-semibold text-lg">Acerca de la plataforma</h2>
            <p className="text-theme-muted text-sm">Conoce más sobre este portafolio o ponte en contacto.</p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/sobre-mi"
              className="px-4 py-2 rounded-lg bg-theme-bg/50 hover:bg-glint/20 text-theme-text text-sm font-medium transition-all border border-theme-border"
            >
              Sobre mi
            </Link>
            <Link
              to="/contacto"
              className="px-4 py-2 rounded-lg bg-glint/10 hover:bg-glint/20 text-glint text-sm font-medium transition-all border border-glint/30"
            >
              Contacto
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}