// Todo o conteúdo do portefólio vive aqui. Para atualizar o site, basta editar este ficheiro.
// Campos a `null` ou com `placeholder: true` aparecem no site marcados como "Por preencher".
import cvAsset from "@/assets/CV_Rui_Alves.pdf.asset.json";
import photoAsset from "@/assets/rui-alves.jpg.asset.json";
import pitchPosterAsset from "@/assets/pitch-rui-alves-capa.jpg.asset.json";
import pitchVideoAsset from "@/assets/pitch-rui-alves.mp4.asset.json";

export type Project = {
  title: string;
  meta: string;
  goal: string;
  did: string;
  result: string | null; // `null` aparece como "Por preencher"
  tags: string[];
  placeholder?: true;
};

export const profile = {
  name: "Rui Alves",
  role: "Estudante do CTeSP em Redes e Sistemas Informáticos",
  school: "ESTGA · Universidade de Aveiro",
  location: "Aveiro, Portugal",
  email: "rui.m.alves@ua.pt",
  tagline: "Redes, sistemas e eletrónica — do circuito ao código.",
};

export const links: {
  linkedin: string;
  cv: string;
  cvFilename: string;
  video: string | null;
  videoFile: string | null;
  videoPoster: string | null;
  photo: string | null;
} = {
  linkedin: "https://www.linkedin.com/in/rui-alves-estga/",
  cv: cvAsset.url,
  cvFilename: "CV_Rui_Alves.pdf",
  // Vídeo de apresentação (pitch). Pôr `video` e `videoFile` a `null` para voltar a "Por preencher".
  video: "https://youtube.com/shorts/7-j_-weRfAI",
  videoFile: pitchVideoAsset.url, // ficheiro original do vídeo, mostrado na secção Pitch
  videoPoster: pitchPosterAsset.url, // imagem mostrada antes de o vídeo começar
  photo: photoAsset.url,
};

// Máximo 150 palavras.
export const bio = [
  "Sou estudante de Redes e Sistemas Informáticos na ESTGA, com formação anterior em Automação Eletrónica e Computadores.",
  "Ao longo do meu percurso académico, tive a oportunidade de estagiar na Reis e Ana, onde ganhei alguma experiência em contexto prático de trabalho. A minha Prova de Aptidão Profissional foi uma casa automatizada que me permitiu pôr as minhas competências à prova.",
  "Tenho interesse em aprofundar o meu conhecimento dentro da área de redes e sistemas para poder ser uma mais-valia para a empresa em que vier a trabalhar.",
];

export const education = [
  {
    title: "CTeSP em Redes e Sistemas Informáticos",
    place: "ESTGA · Universidade de Aveiro",
    period: "2026 – atualidade",
    detail: "Redes, administração de sistemas e análise de tráfego.",
  },
  {
    title: "Curso Profissional de Técnico de Automação Eletrónica e Computadores",
    place: "Escola Secundária da Gafanha da Nazaré",
    period: "09/2024 – 08/2026",
    detail: "Formação em eletrónica, automação, sistemas informáticos e programação.",
  },
];

export const experience = [
  {
    title: "Estagiário (Formação em Contexto de Trabalho)",
    place: "Reis e Ana · Gafanha da Nazaré",
    period: "07/2025 – 08/2026 · 600 horas",
    points: [
      "Apoio aos técnicos em assistências técnicas a equipamentos informáticos e eletrónicos",
      "Montagem e instalação de equipamentos até ao seu funcionamento",
      "Triagem, organização e gestão de materiais e componentes",
      "Acompanhamento do diagnóstico e resolução de avarias em contexto real",
    ],
  },
];

export const technicalSkills = [
  { group: "Redes", items: ["Wireshark", "GNS3", "Linux"] },
  { group: "Eletrónica", items: ["Circuitos", "Sensores", "Montagem de equipamentos"] },
  { group: "Automação", items: ["ESP32", "Arduino", "Domótica"] },
  { group: "Python", items: ["Automatização de tarefas"] },
];

export const softSkills = [
  { title: "Comunicação", note: "Apresentação e defesa da PAP perante o júri." },
  { title: "Trabalho em equipa", note: "Apoio diário a técnicos durante o estágio." },
];

export const languages = [
  { name: "Português", level: "Nativo" },
  { name: "Inglês", level: "B2" },
];

export const projects: Project[] = [
  {
    title: "PAP — Casa automatizada",
    meta: "Prova de Aptidão Profissional · 2026",
    goal: "Criar uma maqueta de habitação com automação de iluminação, alarme, portas e temperatura.",
    did: "Programei em C++ com ESP32 e Arduino, liguei sensores e relés, e fiz a montagem e os testes do circuito eletrónico.",
    result: "Maqueta funcional, avaliada com 18 valores.",
    tags: ["ESP32", "Arduino", "C++", "Domótica"],
  },
  {
    title: "Configuração de NAT em Cisco (GNS3)",
    meta: "Guia 11 · Aprendizagem e Projetos de Comunicações · ESTGA",
    goal: "Configurar NAT dinâmico com overload e redirecionamento de portas, para permitir o acesso à Internet a uma rede privada e a um servidor interno.",
    did: "Montei a rede no GNS3 e configurei rotas, uma ACL e uma pool de endereços públicos num router Cisco. Usei o Wireshark para analisar os pacotes antes e depois da tradução e configurei o redirecionamento de portas para um servidor interno.",
    result: "Os computadores da rede privada passaram a aceder ao exterior, e a tabela de traduções NAT mostrou os endereços traduzidos.",
    tags: ["GNS3", "Cisco", "NAT", "Wireshark"],
  },
];

// Mudar para `true` se os interesses voltarem a ser exemplos por preencher.
export const interestsArePlaceholder: boolean = false;
export const interests = [
  { title: "Videojogos", note: "Jogo desde criança e gosto de desafios mentais." },
  { title: "Cibersegurança", note: "Quero aprofundar os meus conhecimentos nesta matéria." },
  { title: "Automação", note: "Ganhei o gosto no secundário e mantenho-o até hoje." },
];
