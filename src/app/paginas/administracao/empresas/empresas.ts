import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { EmpresaAdministracao } from '../../../modelos/administracao';
import { AdministracaoServico } from '../../../servicos/administracao.servico';

@Component({
  imports: [FormsModule],
  standalone: true,
  selector: 'app-empresas-administrativo',
  templateUrl: './empresas.html',
})
export class EmpresasAdministrativo implements OnInit {
  protected readonly administracao = inject(AdministracaoServico);
  protected empresas: EmpresaAdministracao[] = [];
  protected busca = '';
  protected carregando = true;
  protected erro = '';

  async ngOnInit(): Promise<void> {
    await this.carregar();
  }

  async carregar(): Promise<void> {
    this.carregando = true;
    try {
      this.empresas = await firstValueFrom(
        this.administracao.listarEmpresas(this.busca),
      );
      this.erro = '';
    } catch (erro) {
      this.erro = this.administracao.mensagemErro(
        erro,
        'Não foi possível carregar as empresas.',
      );
    } finally {
      this.carregando = false;
    }
  }

  async alternarAtividade(empresa: EmpresaAdministracao): Promise<void> {
    const acao = empresa.ativa ? 'suspender' : 'reativar';
    if (!window.confirm(`Deseja ${acao} ${empresa.razaoSocial}?`)) return;
    try {
      await firstValueFrom(
        this.administracao.atualizarAtividadeEmpresa(
          empresa.id,
          !empresa.ativa,
        ),
      );
      await this.carregar();
    } catch (erro) {
      this.erro = this.administracao.mensagemErro(
        erro,
        'Não foi possível alterar o acesso da empresa.',
      );
    }
  }
}
