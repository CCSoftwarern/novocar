import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { TEST_PROVIDERS } from '../../testing/test-providers';
import { Cliente } from '../../interfaces/cliente';
import { ClienteService } from '../../service/cliente.service';
import { ClientesComponent } from './clientes.component';

describe('ClientesComponent', () => {
  let component: ClientesComponent;
  let fixture: ComponentFixture<ClientesComponent>;
  let service: jasmine.SpyObj<ClienteService>;

  const cliente: Cliente = {
    id: 1,
    nome: 'João',
    email: 'joao@teste.com',
    perfil: 'CLIENTE'
  };

  beforeEach(async () => {
    localStorage.clear();
    localStorage.setItem('perfil', 'ADMIN');

    service = jasmine.createSpyObj<ClienteService>('ClienteService', [
      'listar', 'buscar', 'atualizar', 'excluir'
    ]);
    service.listar.and.returnValue(of([cliente]));
    service.atualizar.and.returnValue(of(cliente));
    service.excluir.and.returnValue(of(void 0));

    await TestBed.configureTestingModule({
      imports: [ClientesComponent],
      providers: [
        ...TEST_PROVIDERS,
        { provide: ClienteService, useValue: service }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ClientesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve listar os usuários existentes quando o perfil for ADMIN', () => {
    expect(component).toBeTruthy();
    expect(component.isAdmin).toBeTrue();
    expect(service.listar).toHaveBeenCalled();
    expect(component.clientes.length).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('joao@teste.com');
    expect(fixture.nativeElement.textContent).not.toContain('Novo cliente');
  });

  it('não deve carregar nada quando o perfil for CLIENTE', () => {
    localStorage.setItem('perfil', 'CLIENTE');
    service.listar.calls.reset();

    const negado = TestBed.createComponent(ClientesComponent);
    negado.detectChanges();

    expect(negado.componentInstance.isAdmin).toBeFalse();
    expect(service.listar).not.toHaveBeenCalled();
    expect(negado.nativeElement.textContent).toContain('Acesso restrito');
  });

  it('deve rejeitar e-mail inválido sem chamar a API', () => {
    component.showDialog(cliente);
    component.form.patchValue({ email: 'sem-arroba' });

    component.salvar();

    expect(component.form.invalid).toBeTrue();
    expect(service.atualizar).not.toHaveBeenCalled();
  });

  it('deve rejeitar payload de SQL injection na edição', () => {
    component.showDialog(cliente);
    component.form.patchValue({ email: "' OR 1=1 --" });

    component.salvar();

    expect(component.form.invalid).toBeTrue();
    expect(service.atualizar).not.toHaveBeenCalled();
  });

  it('deve normalizar e-mail e nome ao editar usuário existente', () => {
    component.showDialog(cliente);
    component.form.patchValue({
      nome: '  João Silva  ',
      email: '  JOAO@TESTE.COM  '
    });

    component.salvar();

    expect(service.atualizar).toHaveBeenCalledWith(1, {
      nome: 'João Silva',
      email: 'joao@teste.com',
      senha: ''
    });
  });

  it('deve permitir editar sem informar nova senha', () => {
    component.showDialog(cliente);
    component.form.patchValue({ nome: 'João Editado', senha: '', confirmarSenha: '' });

    expect(component.form.valid).toBeTrue();

    component.salvar();

    expect(service.atualizar).toHaveBeenCalledWith(1, {
      nome: 'João Editado',
      email: 'joao@teste.com',
      senha: ''
    });
  });

  it('deve exigir confirmação igual quando uma nova senha é digitada', () => {
    component.showDialog(cliente);
    component.form.patchValue({ senha: '654321', confirmarSenha: '123456' });

    expect(component.form.hasError('senhasDiferentes')).toBeTrue();
  });
});
