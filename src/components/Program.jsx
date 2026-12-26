import SectionTitle from './SectionTitle'
import FeatureCard from './FeatureCard'
import { program } from '../data/program'

export default function Program() {
  return (
    <section id="programme" className="border-t border-encre/10 bg-white/50 py-16 sm:py-24">
      <div className="mx-auto max-w-280 px-4 sm:px-6">
        <SectionTitle
          kicker="Le programme"
          title="Apprendre, pratiquer, livrer."
          text="Trois temps forts, un même objectif : rendre chaque étudiant autonome."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {program.map((item) => (
            <FeatureCard
              key={item.id}
              number={item.number}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}