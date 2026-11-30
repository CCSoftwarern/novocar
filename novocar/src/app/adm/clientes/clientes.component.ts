import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { ConfirmationService, MessageService } from 'primeng/api';

import { Cliente, ClienteForm } from '../../interfaces/cliente';
import { ClienteService } from '../../service/cliente.service';

/** E-mail não pode conter espaço em nenhuma posição. */
function semEspacos(control: AbstractControl): ValidationErrors | null {
  const valor = control.value;
  return typeof valor === 'string' && /\s/.test(valor) ? { espacos: true } : null;
}

/** Senha de 6 a 72 caracteres; vazia é válida apenas na edição. */
function senhaOpcional(control: AbstractControl): ValidationErrors | null {
  const valor = control.value;
  if (valor == null || valor === '') return null;
  return valor.length >= 6 && valor.length <= 72 ? null : { senhaInvalida: true };
}

/** Confirmação só é obrigatória quando o usuário digitou uma nova senha. */
function senhasIguais(group: AbstractControl): ValidationErrors | null {
  const senha = group.get('senha')?.value;
  const confirmar = group.get('confirmarSenha')?.value;
  if (!senha && !confirmar) return null;
  return senha === confirmar ? null : { senhasDiferentes: true };
}

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TableModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    ToastModule,
    ConfirmDialogModule,
    TagModule,
    TooltipModule
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './clientes.component.html',
  styleUrl: './clientes.component.css'
})
export class ClientesComponent implements OnInit {
  private clienteService = inject(ClienteService);
  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);
  private confirmationService = inject(ConfirmationService);

  /** Barreira local: a aba só é aberta para ADMIN, mas reforçamos aqui também. */
  readonly isAdmin = localStorage.getItem('perfil') === 'ADMIN';

  clientes: Cliente[] = [];
  carregando = false;

  visible = false;
  salvando = false;
  idEditando: number | null = null;

  visibleDetalhes = false;
  detalhes: Cliente | null = null;

  form = this.fb.group(
    {
      nome: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
      email: [
        '',
        [
          Validators.required,
          Validators.email,
          Validators.pattern(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/),
          Validators.maxLength(254),
          semEspacos
        ]
      ],
      senha: ['', [senhaOpcional]],
      confirmarSenha: ['']
    },
    { validators: senhasIguais }
  );

  ngOnInit(): void {
    if (!this.isAdmin) return;
    this.carregar();
  }

  carregar(): void {
    this.carregando = true;
    this.clienteService.listar().subscribe({
      next: (clientes) => {
        this.clientes = clientes;
        this.carregando = false;
      },
      error: (erro) => {
        this.carregando = false;
        console.error('Erro ao carregar clientes:', erro);
        this.messageService.add({
          severity: 'error',
          summary: 'Erro',
          detail: this.mensagemErro(erro) ?? 'Não foi possível carregar os clientes.'
        });
      }
    });
  }

  /** Abre o formulário apenas para um usuário já existente. */
  showDialog(cliente: Cliente): void {
    this.idEditando = cliente.id;
    this.form.reset({
      nome: cliente.nome,
      email: cliente.email,
      senha: '',
      confirmarSenha: ''
    });
    this.visible = true;
  }

  abrirDetalhes(cliente: Cliente): void {
    this.detalhes = cliente;
    this.visibleDetalhes = true;
  }

  editarDoDetalhe(): void {
    const cliente = this.detalhes;
    this.visibleDetalhes = false;
    if (cliente) {
      setTimeout(() => this.showDialog(cliente));
    }
  }

  normalizarEmail(): void {
    const controle = this.form.get('email');
    const valor = controle?.value;
    if (typeof valor !== 'string') return;

    const normalizado = valor.trim().toLowerCase();
    if (normalizado !== valor) {
      controle?.setValue(normalizado, { emitEvent: false });
    }
  }

  salvar(): void {
    this.normalizarEmail();

    if (this.form.invalid || this.idEditando === null) {
      this.form.markAllAsTouched();
      return;
    }

    const { nome, email, senha } = this.form.getRawValue();
    if (!nome || !email) return;

    const dados: ClienteForm = {
      nome: nome.trim(),
      email: email.trim().toLowerCase(),
      senha: senha ?? ''
    };

    this.salvando = true;
    this.clienteService.atualizar(this.idEditando, dados).subscribe({
      next: () => {
        this.salvando = false;
        this.visible = false;
        this.messageService.add({
          severity: 'success',
          summary: 'Sucesso',
          detail: 'Cliente atualizado com sucesso!'
        });
        this.carregar();
      },
      error: (erro) => {
        this.salvando = false;
        console.error('Erro ao salvar cliente:', erro);
        this.messageService.add({
          severity: 'error',
          summary: 'Erro',
          detail: this.mensagemErro(erro) ?? 'Falha ao atualizar o cliente.'
        });
      }
    });
  }

  excluir(cliente: Cliente): void {
    this.confirmationService.confirm({
      header: 'Excluir cliente',
      message: `Deseja excluir "${cliente.nome}"? Os agendamentos desse cliente também serão removidos.`,
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Excluir',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.clienteService.excluir(cliente.id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Excluído',
              detail: `Cliente "${cliente.nome}" removido.`
            });
            this.carregar();
          },
          error: (erro) => {
            console.error('Erro ao excluir cliente:', erro);
            this.messageService.add({
              severity: 'error',
              summary: 'Erro',
              detail: this.mensagemErro(erro) ?? 'Não foi possível excluir o cliente.'
            });
          }
        });
      }
    });
  }

  invalido(campo: string): boolean {
    const controle = this.form.get(campo);
    return !!controle && controle.invalid && controle.touched;
  }

  get senhasDiferentes(): boolean {
    return !!this.form.hasError('senhasDiferentes') &&
      !!this.form.get('confirmarSenha')?.touched;
  }

  private mensagemErro(erro: any): string | null {
    const corpo = erro?.error;
    if (corpo && typeof corpo.erro === 'string' && corpo.erro.trim()) {
      return corpo.erro.trim();
    }
    return null;
  }
}
