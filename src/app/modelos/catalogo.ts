export interface CategoriaCatalogo {
  id: string;
  nome: string;
  descricao: string | null;
}

export type ConservacaoDoacao = 'NOVO' | 'USADO';
export type SituacaoDoacao =
  | 'DISPONIVEL'
  | 'EM_NEGOCIACAO'
  | 'CONCLUIDA'
  | 'CANCELADA'
  | 'EXPIRADA';

export interface DoacaoCatalogo {
  id: string;
  titulo: string;
  descricao: string;
  categoria: Pick<CategoriaCatalogo, 'id' | 'nome'>;
  doadora: string;
  quantidade: string;
  cidade: string;
  estado: string;
  publicadaEm: string;
  expiraEm: string | null;
  conservacao: ConservacaoDoacao;
  situacao: SituacaoDoacao;
  imagens: ImagemDoacao[];
}

export interface ImagemDoacao {
  id: string;
  tipoMime: string;
  ordem: number;
  url: string;
}

export interface DadosNovaDoacao {
  titulo: string;
  descricao: string;
  categoriaId: string;
  quantidade: string;
  conservacao: ConservacaoDoacao;
  cidade: string;
  estado: string;
  expiraEm?: string;
}

export interface DadosEmpresa {
  id: string;
  razaoSocial: string;
  cnpj: string;
  responsavel: string;
  endereco: string;
  cidade: string;
  estado: string;
  ativa: boolean;
}

export interface NotificacaoDoacao {
  id: string;
  destinatarioEmail: string;
  tentativa: number;
  resultado: 'PENDENTE' | 'SUCESSO' | 'FALHA';
  erro: string | null;
  criadoEm: string;
  donation: {
    id: string;
    titulo: string;
    cidade: string;
    estado: string;
    situacao: SituacaoDoacao;
    category: Pick<CategoriaCatalogo, 'nome'>;
  };
}
