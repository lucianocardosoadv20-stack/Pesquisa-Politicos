export interface VerbaItem {
  id: string;
  politico: {
    nome: string;
    partido: string;
    cargo: string;
  };
  destino: {
    cidade: string;
    entidade: string;
    valor: number;
    ano: number;
    estado: string;
  };
  detalhes: {
    tipo: string;
    situacao: string;
    data_emissao: string;
    finalidade: string;
    emenda: string;
  };
}

export const mockDatabase: VerbaItem[] = [
  {
    id: "16",
    politico: { nome: "Bruno Miranda", partido: "PDT", cargo: "Vereador" },
    destino: { cidade: "Belo Horizonte", estado: "MG", entidade: "Prefeitura Municipal de Belo Horizonte", valor: 350000, ano: 2024 },
    detalhes: { tipo: "Emenda Impositiva", situacao: "Pago", data_emissao: "2024-02-10", finalidade: "Reforma de praça e iluminação pública", emenda: "2024101" }
  },
  {
    id: "17",
    politico: { nome: "Bruno Miranda", partido: "PDT", cargo: "Vereador" },
    destino: { cidade: "Belo Horizonte", estado: "MG", entidade: "Hospital Odilon Behrens", valor: 500000, ano: 2023 },
    detalhes: { tipo: "Transferência Especial", situacao: "Empenhado", data_emissao: "2023-08-22", finalidade: "Custeio para insumos hospitalares", emenda: "2023055" }
  },
  {
    id: "18",
    politico: { nome: "Bruno Miranda", partido: "PDT", cargo: "Vereador" },
    destino: { cidade: "Belo Horizonte", estado: "MG", entidade: "Fundo Municipal de Assistência Social", valor: 250000, ano: 2024 },
    detalhes: { tipo: "Emenda Impositiva", situacao: "Liberado", data_emissao: "2024-05-15", finalidade: "Apoio a projetos sociais e acolhimento", emenda: "2024220" }
  },
  {
    id: "1",
    politico: { nome: "João Silva", partido: "PL", cargo: "Deputado Federal" },
    destino: { cidade: "Belo Horizonte", estado: "MG", entidade: "Hospital das Clínicas", valor: 1500000, ano: 2024 },
    detalhes: { tipo: "Emenda Individual", situacao: "Pago", data_emissao: "2024-03-15", finalidade: "Reforma da ala pediátrica", emenda: "2024001" }
  },
  {
    id: "2",
    politico: { nome: "João Silva", partido: "PL", cargo: "Deputado Federal" },
    destino: { cidade: "Contagem", estado: "MG", entidade: "Prefeitura Municipal", valor: 500000, ano: 2023 },
    detalhes: { tipo: "Transferência Especial", situacao: "Liberado", data_emissao: "2023-08-10", finalidade: "Pavimentação asfáltica", emenda: "2023055" }
  },
  {
    id: "3",
    politico: { nome: "João Silva", partido: "PL", cargo: "Deputado Federal" },
    destino: { cidade: "Betim", estado: "MG", entidade: "Associação de Moradores", valor: 250000, ano: 2024 },
    detalhes: { tipo: "Emenda Individual", situacao: "Anunciado", data_emissao: "2024-05-01", finalidade: "Construção de quadra poliesportiva", emenda: "2024002" }
  },
  {
    id: "4",
    politico: { nome: "Maria Santos", partido: "PT", cargo: "Senadora" },
    destino: { cidade: "São Paulo", estado: "SP", entidade: "Santa Casa", valor: 3000000, ano: 2024 },
    detalhes: { tipo: "Emenda de Bancada", situacao: "Licitado", data_emissao: "2024-01-20", finalidade: "Compra de equipamentos de UTI", emenda: "2024101" }
  },
  {
    id: "5",
    politico: { nome: "Maria Santos", partido: "PT", cargo: "Senadora" },
    destino: { cidade: "Osasco", estado: "SP", entidade: "Universidade Federal", valor: 2000000, ano: 2023 },
    detalhes: { tipo: "PAC", situacao: "Pago", data_emissao: "2023-11-05", finalidade: "Laboratório de pesquisa", emenda: "PAC001" }
  },
  {
    id: "6",
    politico: { nome: "Carlos Souza", partido: "MDB", cargo: "Deputado Estadual" },
    destino: { cidade: "Campinas", estado: "SP", entidade: "Prefeitura Municipal", valor: 800000, ano: 2024 },
    detalhes: { tipo: "Emenda Individual", situacao: "Empenhado", data_emissao: "2024-04-10", finalidade: "Reforma de escolas", emenda: "2024020" }
  },
  {
    id: "7",
    politico: { nome: "Ana Lima", partido: "PSDB", cargo: "Deputada Federal" },
    destino: { cidade: "Curitiba", estado: "PR", entidade: "Hospital de Clínicas", valor: 1200000, ano: 2024 },
    detalhes: { tipo: "Emenda Individual", situacao: "Pago", data_emissao: "2024-02-15", finalidade: "Custeio da saúde especializada", emenda: "2024090" }
  },
  {
    id: "8",
    politico: { nome: "Ana Lima", partido: "PSDB", cargo: "Deputada Federal" },
    destino: { cidade: "Ponta Grossa", estado: "PR", entidade: "Prefeitura", valor: 650000, ano: 2023 },
    detalhes: { tipo: "Transferência Especial", situacao: "Pago", data_emissao: "2023-09-12", finalidade: "Aquisição de duas ambulâncias", emenda: "2023021" }
  },
  {
    id: "9",
    politico: { nome: "Ana Lima", partido: "PSDB", cargo: "Deputada Federal" },
    destino: { cidade: "Guarapuava", estado: "PR", entidade: "Fundo Municipal de Saúde", valor: 300000, ano: 2024 },
    detalhes: { tipo: "Emenda Individual", situacao: "Liberado", data_emissao: "2024-05-10", finalidade: "Manutenção de UBS", emenda: "2024091" }
  },
  {
    id: "10",
    politico: { nome: "Fernando Costa", partido: "PSD", cargo: "Senador" },
    destino: { cidade: "Goiânia", estado: "GO", entidade: "Secretaria de Segurança", valor: 5000000, ano: 2024 },
    detalhes: { tipo: "Emenda de Relator", situacao: "Pago", data_emissao: "2024-01-05", finalidade: "Modernização da frota policial", emenda: "2024500" }
  },
  {
    id: "11",
    politico: { nome: "Fernando Costa", partido: "PSD", cargo: "Senador" },
    destino: { cidade: "Aparecida de Goiânia", estado: "GO", entidade: "Prefeitura", valor: 1500000, ano: 2024 },
    detalhes: { tipo: "Transferência Especial", situacao: "Liberado", data_emissao: "2024-04-22", finalidade: "Obras de infraestrutura urbana", emenda: "2024501" }
  },
  {
    id: "12",
    politico: { nome: "Roberto Alves", partido: "UNIÃO", cargo: "Deputado Federal" },
    destino: { cidade: "Salvador", estado: "BA", entidade: "Hospital Roberto Santos", valor: 2500000, ano: 2023 },
    detalhes: { tipo: "Emenda Individual", situacao: "Pago", data_emissao: "2023-07-20", finalidade: "Ampliação da emergência", emenda: "2023075" }
  },
  {
    id: "13",
    politico: { nome: "Roberto Alves", partido: "UNIÃO", cargo: "Deputado Federal" },
    destino: { cidade: "Feira de Santana", estado: "BA", entidade: "APAE", valor: 400000, ano: 2024 },
    detalhes: { tipo: "Emenda Individual", situacao: "Empenhado", data_emissao: "2024-03-30", finalidade: "Custeio de serviços de reabilitação", emenda: "2024076" }
  },
  {
    id: "14",
    politico: { nome: "Teresa Mendes", partido: "PSB", cargo: "Deputada Federal" },
    destino: { cidade: "Recife", estado: "PE", entidade: "Universidade Federal de Pernambuco", valor: 1800000, ano: 2024 },
    detalhes: { tipo: "Emenda de Comissão", situacao: "Liberado", data_emissao: "2024-02-28", finalidade: "Reforma de auditórios e laboratórios", emenda: "2024032" }
  },
  {
    id: "15",
    politico: { nome: "Teresa Mendes", partido: "PSB", cargo: "Deputada Federal" },
    destino: { cidade: "Olinda", estado: "PE", entidade: "Prefeitura", valor: 900000, ano: 2023 },
    detalhes: { tipo: "Transferência Especial", situacao: "Pago", data_emissao: "2023-10-15", finalidade: "Revitalização do centro histórico", emenda: "2023033" }
  }
];
