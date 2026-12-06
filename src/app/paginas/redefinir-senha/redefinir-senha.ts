import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AutenticacaoServico } from '../../servicos/autenticacao.servico';

const senhasIguais: ValidatorFn = (
  controle: AbstractControl,
): ValidationErrors | null =>
  controle.get('senha')?.value === controle.get('confirmarSenha')?.value
    ? null
    : { senhasDiferentes: true };

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  standalone: true,
  selector: 'app-redefinir-senha',
  templateUrl: './redefinir-senha.html',
})
export class RedefinirSenha {
  private readonly construtorFormulario = inject(FormBuilder);
  private readonly autenticacao = inject(AutenticacaoServico);
  private readonly token = inject(ActivatedRoute).snapshot.queryParamMap.get('token');

  protected readonly formulario = this.construtorFormulario.nonNullable.group(
    {
      senha: ['', [Validators.required, Validators.minLength(8)]],
      confirmarSenha: ['', Validators.required],
    },
    { validators: senhasIguais },
  );
  protected readonly mensagem = signal('');
  protected readonly erro = signal(
    this.token ? '' : 'O link de redefinição está incompleto ou inválido.',
  );
  protected readonly enviando = signal(false);

  protected redefinir(): void {
    this.mensagem.set('');
    this.erro.set('');
    this.formulario.markAllAsTouched();
    if (!this.token || this.formulario.invalid) return;

    this.enviando.set(true);
    this.autenticacao
      .redefinirSenha(this.token, this.formulario.controls.senha.value)
      .subscribe({
        next: () => {
          this.enviando.set(false);
          this.mensagem.set('Senha redefinida. Entre novamente com a nova senha.');
        },
        error: (erro: unknown) => {
          this.enviando.set(false);
          this.erro.set(
            this.autenticacao.mensagemErro(
              erro,
              'Não foi possível redefinir a senha. Solicite um novo link.',
            ),
          );
        },
      });
  }
}
