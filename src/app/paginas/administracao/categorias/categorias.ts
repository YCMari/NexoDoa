import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { CategoriaAdministracao } from '../../../modelos/administracao';
import { AdministracaoServico } from '../../../servicos/administracao.servico';

@Component({
  imports: [ReactiveFormsModule],
  standalone: true,
  selector: 'app-categorias-administrativo',
  templateUrl: './categorias.html',
})
export class CategoriasAdministrativo implements OnInit {
  protected readonly administracao = inject(AdministracaoServico);
  private readonly formulario = inject(FormBuilder).nonNullable;
  protected readonly formularioCategoria = this.formulario.group({
    nome: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    descricao: ['', Validators.maxLength(300)],
  });
  protected categorias: CategoriaAdministracao[] = [];
  protected carregando = true;
  protected mostrandoFormulario = false;
  protected categoriaEditando: string | null = null;
  protected erro = '';
  protected salvando = false;

  async ngOnInit(): Promise<void> {
    await this.carregar();
  }

  async carregar(): Promise<void> {
    this.carregando = true;
    try {
      this.categorias = await firstValueFrom(
        this.administracao.listarCategorias(),
      );
      this.erro = '';
    } catch (erro) {
      this.erro = this.administracao.mensagemErro(
        erro,
        'Não foi possível carregar as categorias.',
      );
    } finally {
      this.carregando = false;
    }
  }

  novaCategoria(): void {
    this.categoriaEditando = null;
    this.formularioCategoria.reset({ nome: '', descricao: '' });
    this.mostrandoFormulario = true;
    this.erro = '';
  }

  editar(categoria: CategoriaAdministracao): void {
    this.categoriaEditando = categoria.id;
    this.formularioCategoria.setValue({
      nome: categoria.nome,
      descricao: categoria.descricao ?? '',
    });
    this.mostrandoFormulario = true;
    this.erro = '';
  }

  async salvar(): Promise<void> {
    if (this.formularioCategoria.invalid) {
      this.formularioCategoria.markAllAsTouched();
      this.erro = 'Informe um nome válido para a categoria.';
      return;
    }
    this.salvando = true;
    const dados = this.formularioCategoria.getRawValue();
    try {
      if (this.categoriaEditando) {
        await firstValueFrom(
          this.administracao.atualizarCategoria(
            this.categoriaEditando,
            dados,
          ),
        );
      } else {
        await firstValueFrom(this.administracao.criarCategoria(dados));
      }
      this.mostrandoFormulario = false;
      await this.carregar();
    } catch (erro) {
      this.erro = this.administracao.mensagemErro(
        erro,
        'Não foi possível salvar a categoria.',
      );
    } finally {
      this.salvando = false;
    }
  }

  async alternarAtividade(categoria: CategoriaAdministracao): Promise<void> {
    this.erro = '';
    try {
      await firstValueFrom(
        this.administracao.atualizarCategoria(categoria.id, {
          ativa: !categoria.ativa,
        }),
      );
      await this.carregar();
    } catch (erro) {
      this.erro = this.administracao.mensagemErro(
        erro,
        'Não foi possível atualizar a categoria.',
      );
    }
  }
}
