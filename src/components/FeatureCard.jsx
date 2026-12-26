export default function FeatureCard({ number, title, description }) {
  return (
    <article className="flex flex-col rounded-2xl border border-encre/10 bg-white p-6 shadow-sm">
      <span className="text-xs font-bold tracking-widest text-lime">{number}</span>
      <h3 className="mt-3 text-xl font-bold text-foret">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
    </article>
  )
}