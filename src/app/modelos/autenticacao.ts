export type PerfilUsuario = 'ADMIN' | 'EMPRESA' | 'PESSOA';

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  perfil: PerfilUsuario;
  telefone: string;
}

export interface RespostaAutenticacao {
  usuario: Usuario;
}

export interface DadosCadastro {
  tipo: 'EMPRESA' | 'PESSOA';
  email: string;
  senha: string;
  telefone: string;
  aceitouTermos: boolean;
  nome?: string;
  razaoSocial?: string;
  cnpj?: string;
  responsavel?: string;
  endereco?: string;
  cidade?: string;
  estado?: string;
}
