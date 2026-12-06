import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlApi } from '../configuracao';
import {
  CategoriaCatalogo,
  DadosEmpresa,
  DadosNovaDoacao,
  DoacaoCatalogo,
  NotificacaoDoacao,
  SituacaoDoacao,
} from '../modelos/catalogo';

export interface FiltrosCatalogo {
  busca?: string;
  categoriaId?: string;
  cidade?: string;
  estado?: string;
}

@Injectable({ providedIn: 'root' })
export class CatalogoServico {
  private readonly http = inject(HttpClient);

  listarCategorias(): Observable<CategoriaCatalogo[]> {
    return this.http.get<CategoriaCatalogo[]>(`${urlApi}/categorias`);
  }

  listarDoacoes(filtros: FiltrosCatalogo = {}): Observable<DoacaoCatalogo[]> {
    let parametros = new HttpParams();
    for (const [nome, valor] of Object.entries(filtros)) {
      if (valor) parametros = parametros.set(nome, valor);
    }

    return this.http.get<DoacaoCatalogo[]>(`${urlApi}/doacoes`, {
      params: parametros,
    });
  }

  obterDoacao(id: string): Observable<DoacaoCatalogo> {
    return this.http.get<DoacaoCatalogo>(`${urlApi}/doacoes/${id}`);
  }

  listarMinhasDoacoes(): Observable<DoacaoCatalogo[]> {
    return this.http.get<DoacaoCatalogo[]>(`${urlApi}/doacoes/minhas`);
  }

  criarDoacao(
    dados: DadosNovaDoacao,
  ): Observable<DoacaoCatalogo & { notificacoes: { enviadas: number; falhas: number } }> {
    return this.http.post<
      DoacaoCatalogo & { notificacoes: { enviadas: number; falhas: number } }
    >(`${urlApi}/doacoes`, dados);
  }

  atualizarDoacao(
    id: string,
    dados: Partial<DadosNovaDoacao>,
  ): Observable<DoacaoCatalogo> {
    return this.http.patch<DoacaoCatalogo>(`${urlApi}/doacoes/${id}`, dados);
  }

  atualizarSituacao(
    id: string,
    situacao: SituacaoDoacao,
  ): Observable<DoacaoCatalogo> {
    return this.http.patch<DoacaoCatalogo>(
      `${urlApi}/doacoes/${id}/situacao`,
      { situacao },
    );
  }

  cancelarDoacao(id: string): Observable<DoacaoCatalogo> {
    return this.http.delete<DoacaoCatalogo>(`${urlApi}/doacoes/${id}`);
  }

  adicionarImagem(id: string, arquivo: File) {
    const dados = new FormData();
    dados.append('arquivo', arquivo, arquivo.name);
    return this.http.post<{ id: string; url: string }>(
      `${urlApi}/doacoes/${id}/imagens`,
      dados,
    );
  }

  removerImagem(id: string, imagemId: string): Observable<void> {
    return this.http.delete<void>(
      `${urlApi}/doacoes/${id}/imagens/${imagemId}`,
    );
  }

  obterContato(id: string): Observable<{ url: string }> {
    return this.http.get<{ url: string }>(
      `${urlApi}/doacoes/${id}/contato`,
    );
  }

  denunciar(
    doacaoId: string,
    motivo: string,
    descricao?: string,
  ): Observable<{ id: string; situacao: string }> {
    return this.http.post<{ id: string; situacao: string }>(
      `${urlApi}/denuncias`,
      { doacaoId, motivo, ...(descricao?.trim() ? { descricao: descricao.trim() } : {}) },
    );
  }

  listarNotificacoes(): Observable<NotificacaoDoacao[]> {
    return this.http.get<NotificacaoDoacao[]>(`${urlApi}/notificacoes`);
  }

  urlImagem(url: string): string {
    return new URL(url, urlApi).toString();
  }

  listarMeusInteresses(): Observable<CategoriaCatalogo[]> {
    return this.http.get<CategoriaCatalogo[]>(
      `${urlApi}/empresas/meus-interesses`,
    );
  }

  obterMinhaEmpresa(): Observable<DadosEmpresa> {
    return this.http.get<DadosEmpresa>(`${urlApi}/empresas/me`);
  }

  atualizarMinhaEmpresa(
    dados: Partial<Omit<DadosEmpresa, 'id' | 'ativa'>>,
  ): Observable<DadosEmpresa> {
    return this.http.patch<DadosEmpresa>(`${urlApi}/empresas/me`, dados);
  }

  atualizarMeusInteresses(
    categoriasIds: string[],
  ): Observable<CategoriaCatalogo[]> {
    return this.http.put<CategoriaCatalogo[]>(
      `${urlApi}/empresas/meus-interesses`,
      { categoriasIds },
    );
  }

  mensagemErro(erro: unknown, padrao: string): string {
    if (erro instanceof HttpErrorResponse) {
      const mensagem = erro.error?.mensagem;
      if (typeof mensagem === 'string') return mensagem;
    }
    return padrao;
  }
}
