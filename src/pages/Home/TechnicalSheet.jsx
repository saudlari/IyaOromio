const CREDITS = [
  {
    role: 'Criação, coordenação e Fotografia',
    names: 'Yasmin Alves',
  },
  {
    role: 'Pesquisa',
    names: 'Yasmin Alves e Isabela do Lago',
  },
  {
    role: 'Produção',
    names: 'Yasmin Alves',
  },
  {
    role: 'Assistente de Produção',
    names: 'Luanda Mulambo',
  },
  {
    role: 'Direção de Arte e figurino',
    names: 'Akha Rubi',
  },
  {
    role: 'Direção Criativa',
    names: 'Yasmin Alves e Akha Rubi',
  },
  {
    role: 'Fotografia Still',
    names: 'Miller e Rodolfo Mendonça',
  },
  {
    role: 'Iluminação',
    names: 'Rodolfo Mendonça',
  },
  {
    role: 'Design',
    names: 'Filipe Almeida',
  },
  {
    role: 'Desenvolvimento Web',
    names: 'Larissa Carvalho e iwalab.site',
  },
  {
    role: 'Assessoria de Imprensa',
    names: 'Dani Franco',
  },
]

export default function TechnicalSheet() {
  return (
    <div className="min-h-screen py-16 px-4 md:px-8 lg:px-16">
      <div className="container mx-auto bg-base-100/80 backdrop-blur-sm rounded-lg p-8 md:p-12">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-white"></div>
            <h2 className="text-white uppercase tracking-wider text-sm font-semibold">
              CREDITOS
            </h2>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold font-display">
            <span className="text-white">Equipe </span>
            <span className="text-info">Técnica</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-16">
          {CREDITS.map((credit) => (
            <div key={credit.role}>
              <h3 className="text-warning uppercase text-sm font-semibold tracking-wider mb-2">
                {credit.role}
              </h3>
              <p className="text-white text-lg">{credit.names}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/20">
          <h2 className="text-warning uppercase text-sm font-semibold tracking-wider text-center mb-8">
            REALIZACAO E APOIO
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            <div className="text-white uppercase text-sm">LOGO</div>
            <div className="h-8 w-px bg-white/50"></div>
            <div className="text-white uppercase text-sm">LOGO</div>
            <div className="h-8 w-px bg-white/50"></div>
            <div className="text-white uppercase text-sm">LOGO</div>
          </div>
        </div>
      </div>
    </div>
  )
}
