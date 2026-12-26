const currentYear = new Date().getFullYear()
export default function Footer() {
  return (
    <footer className="border-t border-encre/10 bg-papier py-10">
      <div className="mx-auto flex max-w-280 flex-col items-center justify-between gap-4 px-4 text-center sm:px-6 md:flex-row md:text-left">
        <p className="text-sm font-bold text-foret">
          NAJM <span className="font-normal text-muted">/ Sprint Hub</span>
        </p>

        <p className="text-xs text-muted">
          © {currentYear} NAJM — Formation web G1 &amp; G2
        </p>

        <div className="flex items-center gap-6 text-xs font-medium text-muted">
          <a href="#programme" className="hover:text-foret">
            Programme
          </a>
          <a href="#projet" className="hover:text-foret">
            Projet
          </a>
          <a href="#contact" className="hover:text-foret">
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}