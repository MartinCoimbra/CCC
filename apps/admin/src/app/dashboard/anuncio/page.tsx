"use client";

import { useState, type FormEvent } from "react";

export default function AnuncioPrincipalPage() {
  const [title, setTitle] = useState("¡Nuevo horario de pileta!");
  const [message, setMessage] = useState(
    "A partir del lunes la pileta abre de 8 a 21hs todos los días.",
  );
  const [link, setLink] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSavedAt(new Date().toLocaleTimeString());
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Anuncio principal
        </h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Es el banner destacado que ven todos los socios al abrir la app.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <form
          onSubmit={handleSave}
          className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950"
        >
          <div className="flex items-center justify-between rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-800">
            <div>
              <p className="text-sm font-medium text-black dark:text-zinc-50">
                Estado
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {isActive ? "Visible para los socios" : "Oculto en la app"}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={isActive}
              onClick={() => setIsActive((v) => !v)}
              className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                isActive ? "bg-black dark:bg-white" : "bg-zinc-300 dark:bg-zinc-700"
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform dark:bg-black ${
                  isActive ? "translate-x-5" : "translate-x-0.5"
                }`}
              />
            </button>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="anuncio-title"
              className="text-sm font-medium text-zinc-800 dark:text-zinc-200"
            >
              Título
            </label>
            <input
              id="anuncio-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Título del anuncio"
              className="h-11 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-black outline-none transition-colors focus:border-black dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-300"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="anuncio-message"
              className="text-sm font-medium text-zinc-800 dark:text-zinc-200"
            >
              Mensaje
            </label>
            <textarea
              id="anuncio-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Detalle del anuncio"
              rows={4}
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-black outline-none transition-colors focus:border-black dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-300"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="anuncio-link"
              className="text-sm font-medium text-zinc-800 dark:text-zinc-200"
            >
              Enlace (opcional)
            </label>
            <input
              id="anuncio-link"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://..."
              className="h-11 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-black outline-none transition-colors focus:border-black dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-300"
            />
          </div>

          <div className="mt-2 flex items-center gap-3">
            <button
              type="submit"
              className="h-10 rounded-lg bg-black px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            >
              Guardar cambios
            </button>
            {savedAt && (
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                Guardado a las {savedAt}
              </span>
            )}
          </div>
        </form>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
            Vista previa
          </p>
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
            {isActive ? (
              <div className="rounded-lg bg-zinc-900 p-5 text-white dark:bg-zinc-100 dark:text-black">
                <p className="text-xs font-medium uppercase tracking-widest text-white/60 dark:text-black/50">
                  Anuncio
                </p>
                <h3 className="mt-1 text-lg font-semibold">
                  {title || "Título del anuncio"}
                </h3>
                <p className="mt-1 text-sm text-white/80 dark:text-black/70">
                  {message || "Mensaje del anuncio"}
                </p>
                {link && (
                  <p className="mt-3 text-sm font-medium underline underline-offset-2">
                    Ver más
                  </p>
                )}
              </div>
            ) : (
              <p className="py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
                El anuncio está oculto, no se muestra en la app.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
