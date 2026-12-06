import { Routes } from '@angular/router';
import { LayoutAdministrativo } from './componentes/layout-administrativo/layout-administrativo';
import { LayoutPublico } from './componentes/layout-publico/layout-publico';
import { Cadastro } from './paginas/cadastro/cadastro';
import { Doacoes } from './paginas/doacoes/doacoes';
import { Entrar } from './paginas/entrar/entrar';
import { Inicio } from './paginas/inicio/inicio';
import { MinhasDoacoes } from './paginas/minhas-doacoes/minhas-doacoes';
import { NaoEncontrada } from './paginas/nao-encontrada/nao-encontrada';
import { Notificacoes } from './paginas/notificacoes/notificacoes';
import { Painel } from './paginas/painel/painel';
import { Publicar } from './paginas/publicar/publicar';
import { RecuperarAcesso } from './paginas/recuperar-acesso/recuperar-acesso';
import { CategoriasAdministrativo } from './paginas/administracao/categorias/categorias';
import { ConfiguracoesAdministrativo } from './paginas/administracao/configuracoes/configuracoes';
import { DenunciasAdministrativo } from './paginas/administracao/denuncias/denuncias';
import { DoacoesAdministracao } from './paginas/administracao/doacoes-administracao/doacoes-administracao';
import { EmpresasAdministrativo } from './paginas/administracao/empresas/empresas';
import { NotificacoesAdministracao } from './paginas/administracao/notificacoes-administracao/notificacoes-administracao';
import { PerfilAdministrativo } from './paginas/administracao/perfil/perfil';
import { PessoasAdministrativo } from './paginas/administracao/pessoas/pessoas';
import { PainelAdministrativo } from './paginas/administracao/painel/painel';
import { autenticadoGuarda } from './guardas/autenticado.guarda';
import { perfilGuarda } from './guardas/perfil.guarda';
import { RedefinirSenha } from './paginas/redefinir-senha/redefinir-senha';

export const rotas: Routes = [
  {
    path: 'administracao',
    component: LayoutAdministrativo,
    canActivate: [perfilGuarda],
    data: { perfis: ['ADMIN'] },
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'painel' },
      {
        path: 'painel',
        component: PainelAdministrativo,
        title: 'Visão geral administrativa | NexoDoa',
      },
      { path: 'empresas', component: EmpresasAdministrativo, title: 'Empresas | NexoDoa' },
      {
        path: 'pessoas',
        component: PessoasAdministrativo,
        title: 'Pessoas físicas | NexoDoa',
      },
      {
        path: 'doacoes',
        component: DoacoesAdministracao,
        title: 'Doações | Administração | NexoDoa',
      },
      {
        path: 'categorias',
        component: CategoriasAdministrativo,
        title: 'Categorias | NexoDoa',
      },
      {
        path: 'notificacoes',
        component: NotificacoesAdministracao,
        title: 'Notificações | Administração | NexoDoa',
      },
      {
        path: 'denuncias',
        component: DenunciasAdministrativo,
        title: 'Denúncias | NexoDoa',
      },
      {
        path: 'configuracoes',
        component: ConfiguracoesAdministrativo,
        title: 'Configurações | NexoDoa',
      },
      {
        path: 'perfil',
        component: PerfilAdministrativo,
        title: 'Perfil administrativo | NexoDoa',
      },
    ],
  },
  {
    path: '',
    component: LayoutPublico,
    children: [
      { path: '', component: Inicio, title: 'Início | NexoDoa' },
      { path: 'entrar', component: Entrar, title: 'Entrar | NexoDoa' },
      { path: 'cadastro', component: Cadastro, title: 'Cadastro | NexoDoa' },
      {
        path: 'recuperar-acesso',
        component: RecuperarAcesso,
        title: 'Recuperar acesso | NexoDoa',
      },
      {
        path: 'redefinir-senha',
        component: RedefinirSenha,
        title: 'Redefinir senha | NexoDoa',
      },
      { path: 'doacoes', component: Doacoes, title: 'Catálogo | NexoDoa' },
      {
        path: 'publicar',
        component: Publicar,
        canActivate: [autenticadoGuarda],
        title: 'Publicar doação | NexoDoa',
      },
      {
        path: 'minhas-doacoes',
        component: MinhasDoacoes,
        canActivate: [autenticadoGuarda],
        title: 'Minhas doações | NexoDoa',
      },
      {
        path: 'notificacoes',
        component: Notificacoes,
        canActivate: [perfilGuarda],
        data: { perfis: ['EMPRESA'] },
        title: 'Notificações | NexoDoa',
      },
      {
        path: 'painel',
        component: Painel,
        canActivate: [autenticadoGuarda],
        title: 'Meu painel | NexoDoa',
      },
      { path: '**', component: NaoEncontrada, title: 'Página não encontrada | NexoDoa' },
    ],
  },
];
