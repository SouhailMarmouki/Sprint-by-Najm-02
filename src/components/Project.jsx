import SectionTitle from './SectionTitle'

const highlights = [
  'Vite + React',
  'JSX & props',
  'CSS responsive',
  'Livraison GitHub',
]

export default function Project() {
  return (
    <section id="projet" className="bg-foret py-16 text-white sm:py-24">
      <div className="mx-auto grid max-w-280 grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionTitle
            kicker="Projet du sprint 02"
            title="Une landing page en React."
            light
          />

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {highlights.map((point) => (
              <li key={point} className="flex items-center gap-3 text-sm text-white/90">
                <span className="h-2 w-2 rounded-full bg-lime" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-encre/40 p-6 font-mono text-sm text-white/90 shadow-lg">
          <div className="mb-4 flex gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-red-400/80" />
            <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
            <span className="h-3 w-3 rounded-full bg-lime" />
          </div>
          <pre>
            <code>{`function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Program />
        <Project />
        <CTA />
      </main>
      <Footer />
    </>
  );
}`}</code>
          </pre>
        </div>
      </div>
    </section>
  )
}