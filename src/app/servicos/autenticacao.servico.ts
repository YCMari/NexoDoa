import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { urlApi } from '../configuracao';
import {
  DadosCadastro,
  RespostaAutenticacao,
  Usuario,
} from '../modelos/autenticacao';

@Injectable({ providedIn: 'root' })
export class AutenticacaoServico {
  private readonly http = inject(HttpClient);
  readonly usuario = signal<Usuario | null>(null);

  entrar(email: string, senha: string): Observable<RespostaAutenticacao> {
    return this.http
      .post<RespostaAutenticacao>(`${urlApi}/auth/entrar`, { email, senha })
      .pipe(tap(({ usuario }) => this.usuario.set(usuario)));
  }

  cadastrar(dados: DadosCadastro): Observable<RespostaAutenticacao> {
    return this.http
      .post<RespostaAutenticacao>(`${urlApi}/auth/cadastrar`, dados)
      .pipe(tap(({ usuario }) => this.usuario.set(usuario)));
  }

  carregarSessao(): Observable<RespostaAutenticacao> {
    return this.http
      .get<RespostaAutenticacao>(`${urlApi}/auth/sessao`)
      .pipe(tap(({ usuario }) => this.usuario.set(usuario)));
  }

  sair(): Observable<void> {
    return this.http.post<void>(`${urlApi}/auth/sair`, {}).pipe(
      tap(() => this.usuario.set(null)),
    );
  }

  solicitarRecuperacao(email: string): Observable<{ mensagem: string }> {
    return this.http.post<{ mensagem: string }>(
      `${urlApi}/auth/solicitar-recuperacao`,
      { email },
    );
  }

  redefinirSenha(token: string, senha: string): Observable<void> {
    return this.http.post<void>(`${urlApi}/auth/redefinir-senha`, {
      token,
      senha,
    });
  }

  mensagemErro(erro: unknown, padrao: string): string {
    if (erro instanceof HttpErrorResponse) {
      const mensagem = erro.error?.mensagem;
      if (typeof mensagem === 'string') {
        return mensagem;
      }
    }
    return padrao;
  }
}
