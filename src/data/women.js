import LuciInterview from "./interview/LuciInterview";

export const WOMEN_MARKERS = [
  {
    id: "mametu-nvula",
    name: "Mametu Nvula",
    shortDescription:
      "Mãe Criadeira do terreiro de Candomblé Kongo/Angola Inzo Mukongo de Etnia Bantu",
    position: { lat: -1.281, lng: -48.4771 },
    imageUrl: "NVULA-1",
    tags: [
      { label: "Kongo/Angola Inzo Mukongo", icon: "temple" },
      { label: "Brasilia/Outeiro", icon: "location" },
      { label: "Etnia Bantu", icon: "verified" },
    ],
    neighborhood: "Brasilia/Outeiro",
    bio: "Mãe Severina herdou o axé da família e há décadas mantém o Ilê Axé Omí Oodé, às margens do igarapé, onde realiza festas para Oxum e acolhe a comunidade. Conhecida pela força do seu canto e pela medicina das ervas.",
  },
  {
    id: "rosilene-cordeiro",
    name: "Rosilene Cordeiro",
    shortDescription:
      "Educadora, atriz, performer, realizadora de trabalhos artísticos - culturais e cuidadora de umbanda do distrito de Icoaraci",
    position: { lat: -1.2972, lng: -48.4898 },
    imageUrl: "ROSILENECORDEIRO_1",
    tags: [
      { label: "Umbanda", icon: "temple" },
      { label: "Icoaraci", icon: "location" },
      { label: "Performer", icon: "verified" },
    ],
    neighborhood: "Icoaraci",
    bio: "À frente do terreiro Casa de Iansã, Mãe Célia articula ações contra a intolerância religiosa e promove rodas de conversa sobre identidade e axé. Sua liderança fortalece as mulheres nos terreiros de Belém.",
    lifeStory: [
      "Nascida no Bengui, Célia Martins entrou no mundo do axé ainda jovem, chamada por Iansã. Ao longo dos anos, uniu a vida no terreiro ao ativismo, participando de conselhos e fóruns em defesa das religiões de matriz africana.",
      'Seu terreiro é espaço de acolhimento para mães e jovens, com oficinas de dança e culinária afro. "Minha luta é para que nossas filhas e netas não tenham que esconder a fé", diz.',
    ],
    lifeStoryQuote:
      '"O axé não pode ser escondido. Nossas crianças precisam crescer com orgulho do que somos."',
  },
  {
    id: "isabela-do-lago",
    name: "Isabela do Lago",
    shortDescription:
      "Afro-religiosa, rezadeira da tradição de Pena e Maracá e cartomante há mais de 30 anos",
    position: { lat: -1.39785, lng: -48.47507 },
    imageUrl: "ISABELA_DO_LAGO_1",
    tags: [
      { label: "Cartomante", icon: "temple" },
      { label: "Sacramenta", icon: "location" },
      { label: "Liderança Feminina", icon: "verified" },
    ],
    initiationYear: "1975",
    orixa: "Oxalá",
    neighborhood: "Marex",
    bio: "Com quase 50 anos de iniciação, Mãe Raimunda comanda o Ilê Axé Oxalá no bairro da Sacramenta. Reconhecida pela serenidade e pela capacidade de mediar conflitos, é referência para várias casas de axé na região.",
  },
  {
    id: "mae-luci",
    name: "Mãe Luci",
    shortDescription:
      "Mãe de santo do Candomblé Ketu, com mais de 30 anos de trajetória religiosa, residente no bairro do Canudos e Mosqueiro",
    position: [
      { label: "Canudos", lat: -1.4518, lng: -48.4605 },
      { label: "Mosqueiro", lat: -1.1, lng: -48.4 },
    ],
    imageUrl: "MAE_LUCI_1",
    tags: [
      { label: "Candomblé Ketu", icon: "temple" },
      { label: "Bairro de Canudos", icon: "location" },
      { label: "Liderança Feminina", icon: "verified" },
    ],
    neighborhood: "Canudos e Mosqueiro",
    bio: 'Lucicléia de Oliveira Borges, 69 anos, é filha de Iansã, com Oxóssi como juntó e Ogum como terceiro orixá. Desde jovem via o que outras pessoas não viam e, com o apoio da mãe, buscou seu caminho espiritual. Passou pela Umbanda e pela Mina Nagô até ser feita no Candomblé Ketu por Pai Carlos de Iansã, na raiz do Gantois. Com banhos, ervas e oferendas, acolhe quem a procura e se define como "um clínico geral da espiritualidade". Para ela, o axé é sabedoria, força e, acima de tudo, humildade.',
    lifeStory: [
      'Aos 14 anos, via pessoas que os outros não viam, mas era desacreditada e acabou se calando. Sua mãe a ajudou a buscar cuidado e orientação espiritual. Entre separações, dificuldades e a criação dos filhos, chegou a Belém vinda de Macapá. Durante muito tempo resistiu à espiritualidade e temia Seu Tranca Rua das Sete Encruzilhadas, guia que hoje reconhece como companheiro de toda a vida. Num momento em que ficou sem nada, ajoelhou-se e prometeu que, se sua vida tomasse rumo, se dedicaria ao axé e ajudaria quem batesse à sua porta. Sua caminhada passou pela Umbanda e por cerca de 30 anos na Mina Nagô, até ser feita no Candomblé Ketu por Pai Carlos de Iansã, na raiz do Gantois. Filha de Iansã, ela se define como "um clínico geral da espiritualidade" e se considera zeladora, com a humildade e a escuta como base do cuidado.',
    ],
    lifeStoryQuote:
      '"O axé não é riqueza, o axé é sabedoria, é força, é humildade"',
    interview: LuciInterview,
    audio: {
      publicId: "v1798473098/ENTREVISTA_M%C3%83E_LUCI_01._FIINALmp3.mp3",
      title: "Escutar entrevista com Mãe Luci",
    },
    gallery: [
      { imageUrl: "MAE_LUCI_1", caption: "Mae Luci foto 1" },
      { imageUrl: "MAE_LUCI_2", caption: "Mae Luci foto 2" },
      { imageUrl: "MAE_LUCI_3", caption: "Mae Luci foto 3" },
      { imageUrl: "MAE_LUCI_4", caption: "Mae Luci foto 4" },
      { imageUrl: "MAE_LUCI_5", caption: "Mae Luci foto 5" },
      { imageUrl: "MAE_LUCI_6", caption: "Mae Luci foto 6" },
      { imageUrl: "MAE_LUCI_7", caption: "Mae Luci foto 7" },
      { imageUrl: "MAE_LUCI_8", caption: "Mae Luci foto 8" },
      { imageUrl: "MAE_LUCI_9", caption: "Mae Luci foto 9" },
      { imageUrl: "MAE_LUCI_10", caption: "Mae Luci foto 10" },
      { imageUrl: "MAE_LUCI_11", caption: "Mae Luci foto 11" },
      { imageUrl: "MAE_LUCI_12", caption: "Mae Luci foto 12" },
    ],
    phrases: [
      "Eu me considero Zeladora, eu zelo pelo aquilo que me protege.",
      "Você primeiro tem que escutar o filho pra depois poder falar.",
      "Sem Exu a gente não caminha",
    ],
  },
];
