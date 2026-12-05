import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { LogAuditoria } from '../../interfaces/log-auditoria';
import { LogService } from '../../service/log.service';

@Component({
  selector: 'app-logs',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    SelectModule,
    DatePickerModule,
    TagModule,
    TooltipModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './logs.component.html',
  styleUrl: './logs.component.css'
})
export class LogsComponent implements OnInit {
  private logService = inject(LogService);
  private messageService = inject(MessageService);

  /** Barreira local: a aba só é aberta para ADMIN, mas reforçamos aqui também. */
  readonly isAdmin = localStorage.getItem('perfil') === 'ADMIN';

  logs: LogAuditoria[] = [];
  filtrados: LogAuditoria[] = [];
  carregando = false;

  busca = '';
  filtroOperacao: string | null = null;
  filtroPeriodo: Date[] | null = null;

  visibleDetalhes = false;
  detalhe: LogAuditoria | null = null;

  ngOnInit(): void {
    if (!this.isAdmin) return;
    this.carregar();
  }

  get operacoes(): string[] {
    return [...new Set(this.logs.map((log) => log.operacao))]
      .sort((a, b) => a.localeCompare(b, 'pt-BR'));
  }

  get temFiltro(): boolean {
    return !!this.busca.trim() || !!this.filtroOperacao || !!this.filtroPeriodo?.length;
  }

  get totalFiltrado(): number {
    return this.filtrados.length;
  }

  carregar(): void {
    this.carregando = true;
    this.logService.listar().subscribe({
      next: (logs) => {
        this.logs = logs ?? [];
        this.aplicarFiltros();
        this.carregando = false;
      },
      error: (erro) => {
        this.carregando = false;
        console.error('Erro ao carregar logs:', erro);
        this.messageService.add({
          severity: 'error',
          summary: 'Erro',
          detail: this.mensagemErro(erro) ?? 'Não foi possível carregar os logs de auditoria.'
        });
      }
    });
  }

  filtrar(): void {
    this.aplicarFiltros();
  }

  limparFiltros(): void {
    this.busca = '';
    this.filtroOperacao = null;
    this.filtroPeriodo = null;
    this.aplicarFiltros();
  }

  abrirDetalhes(log: LogAuditoria): void {
    this.detalhe = log;
    this.visibleDetalhes = true;
  }

  rotuloOperacao(operacao: string): string {
    const rotulos: Record<string, string> = {
      LOGIN: 'Login',
      REGISTRAR_USUARIO: 'Cadastro de usuário',
      ATUALIZAR_USUARIO: 'Atualização de usuário',
      EXCLUIR_USUARIO: 'Exclusão de usuário',
      CRIAR_CARRO: 'Cadastro de veículo',
      ATUALIZAR_CARRO: 'Atualização de veículo',
      ATUALIZAR_CARRO_POR_MODELO: 'Atualização de veículo por modelo',
      DELETAR_CARRO: 'Exclusão de veículo',
      DELETAR_CARRO_POR_MODELO: 'Exclusão de veículo por modelo',
      UPLOAD_IMAGEM: 'Upload de imagem',
      CRIAR_AGENDAMENTO: 'Agendamento criado',
      ALTERAR_STATUS_AGENDAMENTO: 'Situação do agendamento alterada',
      CANCELAR_AGENDAMENTO: 'Agendamento cancelado'
    };
    return rotulos[operacao] ?? operacao.replaceAll('_', ' ').toLowerCase();
  }

  severidadeOperacao(operacao: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
    if (operacao.startsWith('DELETAR') || operacao.startsWith('EXCLUIR') || operacao === 'CANCELAR_AGENDAMENTO') {
      return 'danger';
    }
    if (operacao.startsWith('CRIAR') || operacao === 'REGISTRAR_USUARIO' || operacao === 'LOGIN') {
      return 'success';
    }
    if (operacao.startsWith('ALTERAR') || operacao.startsWith('ATUALIZAR')) {
      return 'info';
    }
    if (operacao === 'UPLOAD_IMAGEM') {
      return 'warn';
    }
    return 'secondary';
  }

  nomeUsuario(log: LogAuditoria): string {
    return log.usuario ?? (log.id_usuario ? `Usuário #${log.id_usuario}` : 'Sistema');
  }

  nomeVeiculo(log: LogAuditoria): string {
    return log.veiculo ?? (log.id_carro ? `Veículo #${log.id_carro}` : '—');
  }

  parametrosFormatados(log: LogAuditoria | null): string {
    if (!log?.parametros) return '—';
    try {
      return JSON.stringify(JSON.parse(log.parametros), null, 2);
    } catch {
      return log.parametros;
    }
  }

  private aplicarFiltros(): void {
    const termo = this.busca.trim().toLowerCase();
    const operacao = this.filtroOperacao;
    const periodo = this.filtroPeriodo;

    this.filtrados = this.logs.filter((log) => {
      if (operacao && log.operacao !== operacao) {
        return false;
      }

      if (periodo?.length) {
        const horario = new Date(log.horario);
        const inicio = this.inicioDoDia(periodo[0]);
        const fim = this.fimDoDia(periodo[1] ?? periodo[0]);
        if (horario < inicio || horario > fim) {
          return false;
        }
      }

      if (!termo) {
        return true;
      }

      const texto = [
        log.operacao,
        this.rotuloOperacao(log.operacao),
        log.usuario,
        log.veiculo,
        log.parametros
      ]
        .filter((valor): valor is string => !!valor)
        .join(' ')
        .toLowerCase();

      return texto.includes(termo);
    });
  }

  private inicioDoDia(data: Date): Date {
    return new Date(data.getFullYear(), data.getMonth(), data.getDate(), 0, 0, 0, 0);
  }

  private fimDoDia(data: Date): Date {
    return new Date(data.getFullYear(), data.getMonth(), data.getDate(), 23, 59, 59, 999);
  }

  private mensagemErro(erro: any): string | null {
    const corpo = erro?.error;
    if (corpo && typeof corpo.erro === 'string' && corpo.erro.trim()) {
      return corpo.erro.trim();
    }
    return null;
  }
}
