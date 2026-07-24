import { getVerseOfTheDay } from "@/lib/verse-of-the-day";

const STATS = [
  { label: "Posts publicados", value: "12" },
  { label: "Posts en borrador", value: "3" },
  { label: "Anuncio principal", value: "Activo" },
];

export default function DashboardPage() {
  const verse = getVerseOfTheDay();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Resumen
        </h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Estado general del contenido de la app.
        </p>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <h3 className="text-sm font-semibold text-black dark:text-zinc-50">
          Versículo del día
        </h3>
        <blockquote className="mt-3 text-sm italic leading-relaxed text-zinc-700 dark:text-zinc-300">
          “{verse.text}”
        </blockquote>
        <p className="mt-2 text-xs font-medium uppercase tracking-wide text-zinc-400">
          {verse.reference}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950"
          >
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              {stat.label}
            </p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <h3 className="text-sm font-semibold text-black dark:text-zinc-50">
          Accesos rápidos
        </h3>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <a
            href="/dashboard/posts"
            className="flex-1 rounded-lg border border-zinc-200 px-4 py-3 text-sm font-medium text-zinc-700 transition-colors hover:border-black hover:text-black dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-white dark:hover:text-white"
          >
            Gestionar posts →
          </a>
          <a
            href="/dashboard/anuncio"
            className="flex-1 rounded-lg border border-zinc-200 px-4 py-3 text-sm font-medium text-zinc-700 transition-colors hover:border-black hover:text-black dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-white dark:hover:text-white"
          >
            Editar anuncio principal →
          </a>
        </div>
      </div>
    </div>
  );
}
