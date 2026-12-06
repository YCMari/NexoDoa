import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Marca } from '../marca/marca';
import { AutenticacaoServico } from '../../servicos/autenticacao.servico';

@Component({
  imports: [Marca, RouterLink, RouterLinkActive, RouterOutlet],
  standalone: true,
  selector: 'app-layout-publico',
  templateUrl: './layout-publico.html',
})
export class LayoutPublico {
  protected readonly autenticacao = inject(AutenticacaoServico);
  protected readonly mensagemErro = signal('');
  private readonly roteador = inject(Router);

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
