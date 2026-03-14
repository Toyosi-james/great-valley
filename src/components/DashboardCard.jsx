export default function DashboardCard({ title, value }) {
  return (
    <div
      className="
        relative group overflow-hidden
         bg-gray-800/80 backdrop-blur-md border border-purple-500/30 rounded-2xl w-full    mt-2hover:shadow-purple-500/40 transition md:p-9 p-5
      "
    >
      {/* GRADIENT GLOW BACKGROUND */}
      <div
        className="
          absolute inset-0
          opacity-0 group-hover:opacity-100
          transition duration-500
          bg-linear-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10
        "
      />

      {/* SUBTLE LIGHT REFLECTION */}
      <div
        className="
          pointer-events-none absolute inset-0
          bg-linear-to-br from-white/10 via-transparent to-transparent
          opacity-0 group-hover:opacity-100
          transition duration-500
        "
      />

      {/* CONTENT */}
      <div className="relative z-10">
        {/* TITLE */}
        <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/60">
          {title}
        </h3>

        {/* VALUE */}
        <p className="mt-3 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {value}
        </p>
      </div>
    </div>
  );
}