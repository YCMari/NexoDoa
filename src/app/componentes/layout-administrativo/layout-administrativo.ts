import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AutenticacaoServico } from '../../servicos/autenticacao.servico';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  standalone: true,
  selector: 'app-layout-administrativo',
  templateUrl: './layout-administrativo.html',
})
export class LayoutAdministrativo {
  protected readonly autenticacao = inject(AutenticacaoServico);
  private readonly roteador = inject(Router);
  protected readonly mensagemErro = signal('');

  protected readonly secoes = [
    { nome: 'Visão geral', icone: '◉', rota: '/administracao/painel' },
    { nome: 'Empresas', icone: '▦', rota: '/administracao/empresas' },
    { nome: 'Pessoas físicas', icone: '♙', rota: '/administracao/pessoas' },
    { nome: 'Doações', icone: '▰', rota: '/administracao/doacoes' },
    { nome: 'Categorias', icone: '◆', rota: '/administracao/categorias' },
    { nome: 'Notificações', icone: '♧', rota: '/administracao/notificacoes' },
    { nome: 'Denúncias', icone: '⚑', rota: '/administracao/denuncias' },
    { nome: 'Configurações', icone: '⚙', rota: '/administracao/configuracoes' },
  ];

  protected sair(): void {
    this.mensagemErro.set('');
    this.autenticacao.sair().subscribe({
      next: () => void this.roteador.navigateByUrl('/'),
      error: (erro: unknown) =>
        this.mensagemErro.set(
          this.autenticacao.mensagemErro(
            erro,
            'Não foi possível encerrar a sessão. Tente novamente.',
          ),
        ),
    });
  }
}
