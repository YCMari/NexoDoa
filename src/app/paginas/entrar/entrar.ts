import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AutenticacaoServico } from '../../servicos/autenticacao.servico';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  standalone: true,
  selector: 'app-entrar',
  templateUrl: './entrar.html',
})
export class Entrar {
  private readonly construtorFormulario = inject(FormBuilder);
  private readonly autenticacao = inject(AutenticacaoServico);
  private readonly roteador = inject(Router);
  private readonly rota = inject(ActivatedRoute);

  protected readonly formulario = this.construtorFormulario.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    senha: ['', Validators.required],
  });
  protected readonly tentouEnviar = signal(false);
  protected readonly mensagem = signal('');
  protected readonly enviando = signal(false);

  protected entrar(): void {
    this.tentouEnviar.set(true);
    this.mensagem.set('');
    this.formulario.markAllAsTouched();

    if (this.formulario.invalid) {
      return;
    }

    this.enviando.set(true);
    this.autenticacao
      .entrar(this.formulario.controls.email.value, this.formulario.controls.senha.value)
      .subscribe({
        next: () => {
          this.enviando.set(false);
          const voltar = this.rota.snapshot.queryParamMap.get('voltar');
          const destino = voltar?.startsWith('/') && !voltar.startsWith('//')
            ? voltar
            : '/painel';
          void this.roteador.navigateByUrl(destino);
        },
        error: (erro: unknown) => {
          this.enviando.set(false);
          this.mensagem.set(
            this.autenticacao.mensagemErro(erro, 'Não foi possível entrar. Tente novamente.'),
          );
        },
      });
  }
}
