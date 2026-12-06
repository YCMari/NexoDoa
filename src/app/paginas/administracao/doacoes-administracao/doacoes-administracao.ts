import { Component, OnInit, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { DoacaoAdministracao } from '../../../modelos/administracao';
import { SituacaoDoacao } from '../../../modelos/catalogo';
import { AdministracaoServico } from '../../../servicos/administracao.servico';

@Component({
  standalone: true,
  selector: 'app-doacoes-administrativo',
  templateUrl: './doacoes-administracao.html',
})
export class DoacoesAdministracao implements OnInit {
  protected readonly administracao = inject(AdministracaoServico);
  protected doacoes: DoacaoAdministracao[] = [];
  protected carregando = true;
  protected erro = '';

  async ngOnInit(): Promise<void> {
    await this.carregar();
  }

  async carregar(): Promise<void> {
    this.carregando = true;
    try {
      this.doacoes = await firstValueFrom(this.administracao.listarDoacoes());
      this.erro = '';
    } catch (erro) {
      this.erro = this.administracao.mensagemErro(
        erro,
        'Não foi possível carregar as publicações.',
      );
    } finally {
      this.carregando = false;
    }
  }

  async cancelar(doacao: DoacaoAdministracao): Promise<void> {
    if (!window.confirm(`Deseja cancelar a publicação "${doacao.titulo}"?`)) {
      return;
    }
    try {
      await firstValueFrom(this.administracao.cancelarDoacao(doacao.id));
      await this.carregar();
    } catch (erro) {
      this.erro = this.administracao.mensagemErro(
        erro,
        'Não foi possível cancelar a publicação.',
      );
    }
  }

  rotuloSituacao(situacao: SituacaoDoacao): string {
    const rotulos: Record<SituacaoDoacao, string> = {
      DISPONIVEL: 'Disponível',
      EM_NEGOCIACAO: 'Em negociação',
      CONCLUIDA: 'Concluída',
      CANCELADA: 'Cancelada',
      EXPIRADA: 'Expirada',
    };
    return rotulos[situacao];
  }
}
