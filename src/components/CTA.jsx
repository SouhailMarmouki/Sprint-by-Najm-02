export default function CTA({ title, text, email }) {
  return (
    <section id="contact" className="bg-sky py-16 sm:py-20">
      <div className="mx-auto flex max-w-280 flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold tracking-tight text-foret">{title}</h2>
          <p className="mt-2 text-base text-foret/80">{text}</p>
        </div>

        <a
          href={`mailto:${email}`}
          className="inline-flex shrink-0 items-center rounded-lg bg-foret px-6 py-3 text-sm font-semibold text-white transition hover:bg-foret/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
        >
          Rejoindre la formation
        </a>
      </div>
    </section>
  )
}