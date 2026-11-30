import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AutenticacaoService } from '../../service/autenticacao.service';

/** Valida se "senha" e "confirmarSenha" são iguais. */
function senhasIguais(group: AbstractControl): ValidationErrors | null {
  const senha = group.get('senha')?.value;
  const confirmarSenha = group.get('confirmarSenha')?.value;

  return senha === confirmarSenha ? null : { senhasDiferentes: true };
}

/** E-mail não pode conter espaço em nenhuma posição. */
function semEspacos(control: AbstractControl): ValidationErrors | null {
  const valor = control.value;
  return typeof valor === 'string' && /\s/.test(valor) ? { espacos: true } : null;
}

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private autenticacaoService = inject(AutenticacaoService);
  private router = inject(Router);

  modo: 'login' | 'cadastro' = 'login';
  enviando = false;
  mensagem: { tipo: 'sucesso' | 'erro'; texto: string } | null = null;

  private readonly emailValidators = [
    Validators.required,
    Validators.email,
    Validators.pattern(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/),
    Validators.maxLength(254),
    semEspacos
  ];

  loginForm = this.fb.group({
    email: ['', this.emailValidators],
    senha: ['', [Validators.required, Validators.maxLength(72)]]
  });

  cadastroForm = this.fb.group(
    {
      nome: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
      email: ['', this.emailValidators],
      senha: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(72)]],
      confirmarSenha: ['', Validators.required]
    },
    { validators: senhasIguais }
  );

  get senhasDiferentes(): boolean {
    const confirmar = this.cadastroForm.get('confirmarSenha');
    return !!this.cadastroForm.hasError('senhasDiferentes') && !!confirmar?.touched;
  }

  /** Apara as pontas e padroniza minúsculas quando o usuário sai do campo. */
  normalizarEmail(form: FormGroup, campo = 'email'): void {
    const controle = form.get(campo);
    const valor = controle?.value;
    if (typeof valor !== 'string') {
      return;
    }

    const normalizado = valor.trim().toLowerCase();
    if (normalizado !== valor) {
      controle?.setValue(normalizado, { emitEvent: false });
    }
  }

  alternarModo(): void {
    this.modo = this.modo === 'login' ? 'cadastro' : 'login';
    this.mensagem = null;
    this.enviando = false;
    this.loginForm.reset();
    this.cadastroForm.reset();
  }

  entrar(): void {
    // normaliza também no submit (caso o blur não tenha disparado)
    this.normalizarEmail(this.loginForm);

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, senha } = this.loginForm.getRawValue();
    if (!email || !senha) return;

    const emailNormalizado = email.trim().toLowerCase();
    this.loginForm.patchValue({ email: emailNormalizado }, { emitEvent: false });

    this.enviando = true;
    this.mensagem = null;

    this.autenticacaoService.login(emailNormalizado, senha).subscribe({
      next: (resposta) => {
        this.enviando = false;
        localStorage.setItem('token', resposta.token);
        localStorage.setItem('perfil', resposta.perfil);

        // ADMIN vê tudo; CLIENTE cai direto no agendamento (menu filtrado no MainComponent)
        this.router.navigate(['/main']);
      },
      error: (erro) => {
        this.enviando = false;
        console.error('Não foi possível fazer login:', erro);
        this.mensagem = {
          tipo: 'erro',
          texto:
            erro.status === 401
              ? 'E-mail ou senha inválidos.'
              : erro.status === 429
                ? (this.mensagemServidor(erro) ?? 'Muitas tentativas. Tente novamente em alguns minutos.')
                : 'Não foi possível entrar. Verifique se o servidor está no ar.'
        };
      }
    });
  }

  cadastrar(): void {
    this.normalizarEmail(this.cadastroForm);

    if (this.cadastroForm.invalid) {
      this.cadastroForm.markAllAsTouched();
      return;
    }

    const { nome, email, senha } = this.cadastroForm.getRawValue();
    if (!nome || !email || !senha) return;

    const nomeNormalizado = nome.trim();
    const emailNormalizado = email.trim().toLowerCase();

    this.enviando = true;
    this.mensagem = null;

    this.autenticacaoService.registrar(nomeNormalizado, emailNormalizado, senha).subscribe({
      next: () => {
        this.enviando = false;
        this.loginForm.patchValue({ email: emailNormalizado });
        this.cadastroForm.reset();
        this.modo = 'login';
        this.mensagem = { tipo: 'sucesso', texto: 'Conta criada com sucesso! Faça login.' };
      },
      error: (erro) => {
        this.enviando = false;
        console.error('Não foi possível cadastrar:', erro);

        const detalhe = this.mensagemServidor(erro);
        this.mensagem = {
          tipo: 'erro',
          texto:
            detalhe ??
            (erro.status === 409
              ? 'Esse e-mail ou nome já está cadastrado.'
              : 'Não foi possível criar a conta. Tente novamente.')
        };
      }
    });
  }

  private mensagemServidor(erro: any): string | null {
    const corpo = erro?.error;
    if (typeof corpo === 'string' && corpo.trim()) {
      return corpo.trim();
    }
    if (corpo && typeof corpo.erro === 'string' && corpo.erro.trim()) {
      return corpo.erro.trim();
    }
    return null;
  }
}
