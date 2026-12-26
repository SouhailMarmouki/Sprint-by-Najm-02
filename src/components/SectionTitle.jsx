export default function SectionTitle({ kicker, title, text, light = false }) {
  return (
    <div className="max-w-2xl">
      <p
        className={`text-xs font-bold uppercase tracking-widest ${
          light ? 'text-lime' : 'text-lime'
        }`}
      >
        {kicker}
      </p>
      <h2
        className={`mt-2 text-3xl font-bold tracking-tight sm:text-4xl ${
          light ? 'text-white' : 'text-encre'
        }`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-4 text-base leading-relaxed ${light ? 'text-white/80' : 'text-muted'}`}>
          {text}
        </p>
      )}
    </div>
  )
}