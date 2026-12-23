import LearnMoreButton from '../../buttons/LearnMoreButton'
import { cldUrl } from '../../utils/cloudinary'

export default function AboutSection() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="card bg-base-100 shadow-sm max-w-5xl mx-auto overflow-hidden">
          <div className="hero-content flex-col lg:flex-row lg:items-stretch gap-8 p-8 lg:p-12">
            <figure className="flex-shrink-0">
              <img
                src={cldUrl('TEAM')}
                alt="Sobre o projeto"
                className="max-w-lg w-full lg:w-auto rounded-xl object-cover shadow-lg"
              />
            </figure>
            <div className="card-body flex flex-col justify-between p-0 lg:pl-4">
              <h1 className="text-5xl font-bold font-display text-base-contsent">
                Sobre <span className="text-secondary">o projeto</span>
              </h1>
              <p className="py-6 text-base-content/90">
              “Iyá Oromiô: Mulheres de Axé” é um projeto de pesquisa em Artes Visuais 
              dedicado às trajetórias de vida de mulheres que exercem papéis de liderança
             e ocupam importantes cargos nas religiões de matriz africana na Região Metropolitana de Belém. 
             Por meio do mapeamento, pesquisa biográfica e de ensaios fotográficos, o projeto busca registrar, valorizar e dar visibilidade às suas histórias, experiências, ancestralidades e contribuições para a preservação dos saberes e das tradições afro-religiosas.
             <br />
             <br />
             A pesquisa se insere no contexto da diversidade cultural e religiosa da região amazônica, onde a presença de terreiros de matriz africana é marcante. O projeto busca resgatar a memória e a identidade das mulheres que, ao longo dos séculos, foram protagonistas da cultura afro-brasileira, contribuindo para a manutenção e difusão dos saberes e das tradições.
              </p>
              <div className="card-actions w-fit pt-2">
                <LearnMoreButton />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
