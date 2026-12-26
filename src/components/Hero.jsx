export default function Hero() {
  const stats = [
    { value: '7', label: 'sprints' },
    { value: '5', label: 'jours / sprint' },
    { value: '2', label: 'groupes' },
  ]

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto grid max-w-280 grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-lime">
            FORMATION WEB · 2026–2027
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-foret sm:text-5xl">
            Une semaine.
            <br />
            Un sprint. Un projet.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
            Construisez des interfaces web modernes avec React, Vite et Tailwind CSS à travers un
            parcours intensif orienté pratique et livraison.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#programme"
              className="rounded-lg bg-foret px-6 py-3 text-sm font-semibold text-white transition hover:bg-foret/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              Découvrir le programme
            </a>
            <a
              href="#projet"
              className="rounded-lg border border-foret/20 bg-white px-6 py-3 text-sm font-semibold text-foret transition hover:border-foret focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              Voir le projet React
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-encre/10 bg-white p-8 shadow-sm">
          <div className="grid grid-cols-3 gap-4 divide-x divide-encre/10 text-center">
            {stats.map((item) => (
              <div key={item.label} className="px-2">
                <p className="text-3xl font-extrabold text-foret sm:text-4xl">{item.value}</p>
                <p className="mt-1 text-xs font-medium text-muted sm:text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}