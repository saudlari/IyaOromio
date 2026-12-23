import WomanCard from '../../components/WomanCard'
import { WOMEN_MARKERS } from '../../data/women'

export default function WomanSection() {
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center md:mb-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Retratos
          </p>
          <h1 className="font-display text-4xl font-bold md:text-5xl">
            Mulheres <span className="text-secondary">de Axé</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-base-content/80 md:text-lg">
            Conheça as trajetórias que sustentam o axé na Região Metropolitana de Belém.
          </p>
        </div>

        <div className="grid grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 xl:grid-cols-4 xl:gap-10">
          {WOMEN_MARKERS.map((woman) => (
            <WomanCard key={woman.id} woman={woman} />
          ))}
        </div>
      </div>
    </section>
  )
}
