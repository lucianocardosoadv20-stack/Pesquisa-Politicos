export interface DashboardData {
  total_valor: number;
  total_pago: number;
  emendas_por_status: { name: string; value: number }[];
  top_parlamentares: { nome: string; valor: number }[];
}

export interface Verba {
  politico?: {
    nome: string;
    partido: string;
    cargo: string;
  };
  destino?: {
    cidade: string;
    entidade: string;
    valor: number;
    ano: number;
  };
  detalhes?: {
    tipo: string;
    situacao: 'Pago' | 'Em andamento' | 'Liberado' | 'Finalizado' | string;
    data_emissao?: string;
    finalidade?: string;
  };
}
