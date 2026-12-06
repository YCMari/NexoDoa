import { Component, inject } from '@angular/core';
import { AutenticacaoServico } from '../../../servicos/autenticacao.servico';

@Component({
  standalone: true,
  selector: 'app-perfil-administrativo',
  templateUrl: './perfil.html',
})
export class PerfilAdministrativo {
  protected readonly autenticacao = inject(AutenticacaoServico);
}
