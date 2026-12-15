export function LoadingScreen() {
  return (
    <div className="min-h-screen bg-base flex items-center justify-center">
      <div className="flex flex-col items-center gap-4 text-neutral-400">
        <div className="w-8 h-8 border-2 border-neutral-300 border-t-accent rounded-full animate-spin" />
        <p className="text-xs uppercase tracking-[0.3em]">Cargando invitación…</p>
      </div>
    </div>
  );
}

export function NotFoundScreen() {
  return (
    <div className="min-h-screen bg-base flex items-center justify-center px-6 text-center">
      <div>
        <div className="w-px h-12 bg-accent-40 mx-auto mb-8" />
        <h1 className="text-4xl md:text-5xl font-serif text-neutral-800 mb-4">Invitación no encontrada</h1>
        <p className="text-neutral-400 text-sm">
          Revisa que el enlace sea correcto o contacta a quien te invitó.
        </p>
      </div>
    </div>
  );
}
