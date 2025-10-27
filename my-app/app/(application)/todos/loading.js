export default function LoadingTodos() {
  return (
    <div className="p-8">
      <h1 className="text-center text-white text-5xl font-bold mb-8">Todos</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="bg-neutral-800 rounded-lg shadow-lg p-3 overflow-hidden relative"
          >
            {/* shimmer overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[shimmer_1.5s_infinite]"></div>

            {/* placeholders */}
            <div className="space-y-3">
              <div className="h-6 bg-neutral-700 rounded w-3/4"></div>
              <div className="h-4 bg-neutral-700 rounded w-1/2"></div>
              <div className="h-4 bg-neutral-700 rounded w-1/3"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
