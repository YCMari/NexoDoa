import { DatePipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { NotificacaoDoacao } from '../../modelos/catalogo';
import { CatalogoServico } from '../../servicos/catalogo.servico';

@Component({
  imports: [DatePipe],
  standalone: true,
  selector: 'app-notificacoes',
  templateUrl: './notificacoes.html',
})
export class Notificacoes implements OnInit {
  private readonly catalogo = inject(CatalogoServico);
  protected avisos: NotificacaoDoacao[] = [];
  protected carregando = true;
  protected erro = '';

  async ngOnInit(): Promise<void> {
    try {
      this.avisos = await firstValueFrom(this.catalogo.listarNotificacoes());
    } catch (erro) {
      this.erro = this.catalogo.mensagemErro(
        erro,
        'Não foi possível carregar o histórico de notificações.',
      );
    } finally {
      this.carregando = false;
    }
  }
}
