export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-encre/10 bg-papier/95 backdrop-blur">
      <div className="mx-auto flex max-w-280 items-center justify-between px-4 py-4 sm:px-6">
        <a
          href="#"
          className="text-sm font-bold tracking-tight text-foret focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
        >
          NAJM <span className="font-normal text-muted">/ Sprint Hub</span>
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 md:flex">
          <a href="#programme" className="text-sm font-medium text-encre hover:text-foret">
            Programme
          </a>
          <a href="#projet" className="text-sm font-medium text-encre hover:text-foret">
            Projet
          </a>
          <a href="#contact" className="text-sm font-medium text-encre hover:text-foret">
            Contact
          </a>
        </nav>

        <a
          href="#contact"
          className="rounded-lg bg-foret px-4 py-2 text-sm font-semibold text-white transition hover:bg-foret/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
        >
          Rejoindre
        </a>
      </div>
    </header>
  )
}