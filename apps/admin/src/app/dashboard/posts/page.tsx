"use client";

import { useState, type FormEvent } from "react";

type PostStatus = "publicado" | "borrador";

type Post = {
  id: string;
  title: string;
  excerpt: string;
  status: PostStatus;
  createdAt: string;
};

const INITIAL_POSTS: Post[] = [
  {
    id: "1",
    title: "Bienvenidos a la nueva temporada",
    excerpt: "Arrancamos con novedades para todos los socios.",
    status: "publicado",
    createdAt: "2026-07-10",
  },
  {
    id: "2",
    title: "Horarios actualizados del club",
    excerpt: "Consultá los nuevos horarios de atención.",
    status: "publicado",
    createdAt: "2026-07-15",
  },
  {
    id: "3",
    title: "Próximo evento (en preparación)",
    excerpt: "Todavía estamos definiendo la fecha.",
    status: "borrador",
    createdAt: "2026-07-20",
  },
];

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");

  function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) return;

    const newPost: Post = {
      id: crypto.randomUUID(),
      title: title.trim(),
      excerpt: excerpt.trim(),
      status: "borrador",
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setPosts((prev) => [newPost, ...prev]);
    setTitle("");
    setExcerpt("");
    setIsFormOpen(false);
  }

  function toggleStatus(id: string) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              status: post.status === "publicado" ? "borrador" : "publicado",
            }
          : post,
      ),
    );
  }

  function removePost(id: string) {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Posts
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Creá, publicá y ordená el contenido que se muestra en la app.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsFormOpen((open) => !open)}
          className="h-10 rounded-lg bg-black px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          {isFormOpen ? "Cancelar" : "Nuevo post"}
        </button>
      </div>

      {isFormOpen && (
        <form
          onSubmit={handleCreate}
          className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950"
        >
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="post-title"
              className="text-sm font-medium text-zinc-800 dark:text-zinc-200"
            >
              Título
            </label>
            <input
              id="post-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Título del post"
              className="h-11 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-black outline-none transition-colors focus:border-black dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-300"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="post-excerpt"
              className="text-sm font-medium text-zinc-800 dark:text-zinc-200"
            >
              Resumen
            </label>
            <textarea
              id="post-excerpt"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Breve descripción del post"
              rows={3}
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-black outline-none transition-colors focus:border-black dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-300"
            />
          </div>

          <button
            type="submit"
            className="h-10 self-start rounded-lg bg-black px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            Guardar como borrador
          </button>
        </form>
      )}

      <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 text-zinc-500 dark:bg-zinc-950 dark:text-zinc-400">
            <tr>
              <th className="px-4 py-3 font-medium">Título</th>
              <th className="px-4 py-3 font-medium">Estado</th>
              <th className="px-4 py-3 font-medium">Fecha</th>
              <th className="px-4 py-3 font-medium text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 bg-white dark:divide-zinc-800 dark:bg-zinc-950">
            {posts.map((post) => (
              <tr key={post.id}>
                <td className="px-4 py-3">
                  <p className="font-medium text-black dark:text-zinc-50">
                    {post.title}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {post.excerpt}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                      post.status === "publicado"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400"
                        : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                    }`}
                  >
                    {post.status === "publicado" ? "Publicado" : "Borrador"}
                  </span>
                </td>
                <td className="px-4 py-3 text-zinc-500 dark:text-zinc-400">
                  {post.createdAt}
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => toggleStatus(post.id)}
                      className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-black hover:text-black dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-white dark:hover:text-white"
                    >
                      {post.status === "publicado" ? "Pasar a borrador" : "Publicar"}
                    </button>
                    <button
                      type="button"
                      onClick={() => removePost(post.id)}
                      className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:border-red-600 dark:border-zinc-700 dark:text-red-400 dark:hover:border-red-400"
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {posts.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-8 text-center text-zinc-500 dark:text-zinc-400"
                >
                  No hay posts todavía.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
