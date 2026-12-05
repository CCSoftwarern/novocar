import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MessageService } from 'primeng/api';
import { of, throwError } from 'rxjs';

import { TEST_PROVIDERS } from '../../testing/test-providers';
import { LogAuditoria } from '../../interfaces/log-auditoria';
import { LogService } from '../../service/log.service';
import { LogsComponent } from './logs.component';

describe('LogsComponent', () => {
  let component: LogsComponent;
  let fixture: ComponentFixture<LogsComponent>;
  let service: jasmine.SpyObj<LogService>;

  const logs: LogAuditoria[] = [
    {
      id: 2,
      horario: '2026-12-03T10:30:00',
      id_carro: 10,
      veiculo: 'Chevrolet Onix',
      id_usuario: 7,
      usuario: 'Ana Admin',
      operacao: 'CRIAR_CARRO',
      parametros: '{"modelo":"Onix","preco":74990}'
    },
    {
      id: 1,
      horario: '2026-12-01T08:00:00',
      id_carro: null,
      veiculo: null,
      id_usuario: 3,
      usuario: 'João Cliente',
      operacao: 'LOGIN',
      parametros: '{"email":"joao@teste.com"}'
    }
  ];

  beforeEach(async () => {
    localStorage.clear();
    localStorage.setItem('perfil', 'ADMIN');

    service = jasmine.createSpyObj<LogService>('LogService', ['listar']);
    service.listar.and.returnValue(of(logs));

    await TestBed.configureTestingModule({
      imports: [LogsComponent],
      providers: [
        ...TEST_PROVIDERS,
        { provide: LogService, useValue: service }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LogsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve listar os logs para o ADMIN', () => {
    expect(component.isAdmin).toBeTrue();
    expect(service.listar).toHaveBeenCalled();
    expect(component.logs.length).toBe(2);
    expect(component.filtrados.length).toBe(2);
    expect(fixture.nativeElement.textContent).toContain('Ana Admin');
    expect(fixture.nativeElement.textContent).toContain('Cadastro de veículo');
  });

  it('não deve carregar logs quando o perfil for CLIENTE', () => {
    localStorage.setItem('perfil', 'CLIENTE');
    service.listar.calls.reset();

    const negado = TestBed.createComponent(LogsComponent);
    negado.detectChanges();

    expect(negado.componentInstance.isAdmin).toBeFalse();
    expect(service.listar).not.toHaveBeenCalled();
    expect(negado.nativeElement.textContent).toContain('Acesso restrito');
  });

  it('deve filtrar por texto em usuário, veículo ou operação', () => {
    component.busca = 'onix';
    component.filtrar();

    expect(component.filtrados.length).toBe(1);
    expect(component.filtrados[0].operacao).toBe('CRIAR_CARRO');

    component.busca = 'joão';
    component.filtrar();

    expect(component.filtrados.length).toBe(1);
    expect(component.filtrados[0].operacao).toBe('LOGIN');
  });

  it('deve filtrar por operação e período', () => {
    component.filtroOperacao = 'LOGIN';
    component.filtroPeriodo = [new Date(2026, 11, 1), new Date(2026, 11, 1)];
    component.filtrar();

    expect(component.filtrados.length).toBe(1);
    expect(component.filtrados[0].usuario).toBe('João Cliente');
  });

  it('deve limpar os filtros e voltar a mostrar todos os logs', () => {
    component.busca = 'onix';
    component.filtroOperacao = 'LOGIN';
    component.filtroPeriodo = [new Date(2026, 11, 3)];
    component.filtrar();
    expect(component.filtrados.length).toBe(0);

    component.limparFiltros();

    expect(component.temFiltro).toBeFalse();
    expect(component.filtrados.length).toBe(2);
  });

  it('deve abrir os detalhes com os parâmetros formatados', () => {
    component.abrirDetalhes(logs[0]);

    expect(component.visibleDetalhes).toBeTrue();
    expect(component.parametrosFormatados(component.detalhe)).toContain('"modelo": "Onix"');
    expect(component.nomeVeiculo(logs[1])).toBe('—');
  });

  it('deve avisar quando a API falhar e manter os dados já carregados', () => {
    const messageService = fixture.debugElement.injector.get(MessageService);
    spyOn(messageService, 'add');
    service.listar.and.returnValue(throwError(() => ({ error: { erro: 'Falha no servidor' } })));

    component.carregar();

    expect(component.carregando).toBeFalse();
    expect(component.logs.length).toBe(2);
    expect(messageService.add).toHaveBeenCalledWith(
      jasmine.objectContaining({ severity: 'error', detail: 'Falha no servidor' })
    );
  });
});
