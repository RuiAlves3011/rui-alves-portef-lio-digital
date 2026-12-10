// Todo o conteúdo do portefólio vive aqui. Para atualizar o site, basta editar este ficheiro.
// Campos a `null` ou com `placeholder: true` aparecem no site marcados como "Por preencher".
import cvAsset from "@/assets/CV_Rui_Alves.pdf.asset.json";
import photoAsset from "@/assets/rui-alves.jpg.asset.json";

export type Project = {
  title: string;
  meta: string;
  goal: string;
  did: string;
  result: string;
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
  photo: string | null;
} = {
  linkedin: "https://www.linkedin.com/in/rui-alves-estga/",
  cv: cvAsset.url,
  cvFilename: "CV_Rui_Alves.pdf",
  video: null, // POR PREENCHER: ligação para o vídeo de apresentação
  photo: photoAsset.url,
};

// Máximo 150 palavras.
export const bio = [
  "Sou o Rui Alves, estudante do CTeSP em Redes e Sistemas Informáticos na ESTGA, Universidade de Aveiro. Venho de um curso profissional de Automação, Eletrónica e Computadores, onde ganhei o gosto por perceber como as coisas funcionam por dentro — do circuito ao código.",
  "Na minha PAP construí uma casa automatizada com ESP32 e Arduino, avaliada com 18 valores. No estágio na Reis e Ana apoiei técnicos em assistências, na montagem de equipamentos e no diagnóstico de avarias em contexto real.",
  "Hoje uso Wireshark e GNS3 para analisar tráfego e simular redes, e Python para automatizar tarefas. Procuro um estágio final onde possa aplicar o que sei sobre redes, assistência técnica e sistemas.",
];

export const education = [
  {
    title: "CTeSP em Redes e Sistemas Informáticos",
    place: "ESTGA · Universidade de Aveiro",
    period: "Em formação",
    detail: "Redes, administração de sistemas e análise de tráfego.",
  },
  {
    title: "Curso Profissional de Técnico de Automação, Eletrónica e Computadores",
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
  { group: "Redes", items: ["Wireshark", "GNS3"] },
  { group: "Programação", items: ["Python", "C++"] },
  {
    group: "Eletrónica e automação",
    items: ["ESP32", "Arduino", "Circuitos", "Sensores", "Domótica"],
  },
  { group: "Hardware", items: ["Montagem de equipamentos", "Manutenção"] },
];

export const softSkills = [
  { title: "Trabalho em equipa", note: "Apoio diário a técnicos durante o estágio." },
  { title: "Resolução de problemas", note: "Diagnóstico de avarias em contexto real." },
  { title: "Organização", note: "Triagem e gestão de materiais e componentes." },
  { title: "Autonomia", note: "Montagem e testes da PAP do início ao fim." },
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
    // POR PREENCHER: substituir pelo segundo projeto ou evidência e apagar `placeholder`.
    title: "Segundo projeto ou evidência",
    meta: "Ex.: projeto de aula, rede em casa, repositório GitHub, certificação Cisco",
    goal: "Que problema ou desafio quiseste resolver.",
    did: "O que fizeste, com que ferramentas.",
    result: "O que ficou a funcionar, a nota ou o que aprendeste.",
    tags: [],
    placeholder: true,
  },
];

// POR PREENCHER: substituir pelos interesses reais e mudar para `false`.
export const interestsArePlaceholder = true;
export const interests = [
  { title: "Interesse 1", note: "Ex.: um desporto, clube ou atividade regular." },
  { title: "Interesse 2", note: "Ex.: tecnologia que exploras por conta própria." },
  { title: "Interesse 3", note: "Ex.: voluntariado, música, viagens." },
];
