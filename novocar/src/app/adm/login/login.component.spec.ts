import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { AutenticacaoService, RespostaLogin } from '../../service/autenticacao.service';
import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let auth: jasmine.SpyObj<AutenticacaoService>;
  let router: Router;

  const resposta: RespostaLogin = {
    token: 'token-teste',
    tipo: 'Bearer',
    perfil: 'CLIENTE',
    nome: 'João',
    email: 'joao@teste.com'
  };

  beforeEach(async () => {
    localStorage.clear();

    auth = jasmine.createSpyObj<AutenticacaoService>('AutenticacaoService', ['login', 'registrar']);
    auth.login.and.returnValue(of(resposta));
    auth.registrar.and.returnValue(of('Cliente cadastrado.'));

    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        provideRouter([]),
        { provide: AutenticacaoService, useValue: auth }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.resolveTo(true);
    fixture.detectChanges();
  });

  it('deve criar o componente com o campo de e-mail', () => {
    expect(component).toBeTruthy();
    const input = fixture.nativeElement.querySelector('#email');
    expect(input).toBeTruthy();
    expect(input.type).toBe('email');
  });

  it('deve rejeitar e-mail em formato inválido', () => {
    const email = component.loginForm.get('email');
    email?.setValue('sem-arroba');
    email?.markAsTouched();
    fixture.detectChanges();

    expect(email?.invalid).toBeTrue();
    expect(email?.hasError('email') || email?.hasError('pattern')).toBeTrue();
    expect(fixture.nativeElement.textContent).toContain('Informe um e-mail válido.');
    expect(auth.login).not.toHaveBeenCalled();
  });

  it('deve rejeitar e-mail com espaços', () => {
    const email = component.loginForm.get('email');
    email?.setValue('joao @teste.com');
    email?.markAsTouched();
    fixture.detectChanges();

    expect(email?.hasError('espacos')).toBeTrue();
    expect(fixture.nativeElement.textContent).toContain('O e-mail não pode conter espaços.');
  });

  it('deve rejeitar payload de SQL injection no e-mail', () => {
    const email = component.loginForm.get('email');
    email?.setValue("' OR 1=1 --");
    email?.markAsTouched();

    expect(email?.invalid).toBeTrue();
    component.entrar();
    expect(auth.login).not.toHaveBeenCalled();
  });

  it('não deve enviar o formulário de login quando inválido', () => {
    component.loginForm.get('email')?.setValue('invalido');
    component.loginForm.get('senha')?.setValue('');

    component.entrar();

    expect(component.loginForm.get('email')?.touched).toBeTrue();
    expect(auth.login).not.toHaveBeenCalled();
  });

  it('deve normalizar o e-mail e fazer login por e-mail', () => {
    component.loginForm.get('email')?.setValue('  ADMIN@FlexDrive.com  ');
    component.loginForm.get('senha')?.setValue('123456');

    component.entrar();

    expect(auth.login).toHaveBeenCalledWith('admin@flexdrive.com', '123456');
    expect(localStorage.getItem('token')).toBe('token-teste');
    expect(router.navigate).toHaveBeenCalledWith(['/main']);
  });

  it('deve exibir a mensagem do servidor quando houver muitas tentativas', () => {
    auth.login.and.returnValue(throwError(() => ({
      status: 429,
      error: { erro: 'Muitas tentativas de login. Tente novamente em alguns minutos.' }
    })));

    component.loginForm.get('email')?.setValue('joao@teste.com');
    component.loginForm.get('senha')?.setValue('123456');
    component.entrar();
    fixture.detectChanges();

    expect(component.mensagem?.texto).toContain('Muitas tentativas');
  });

  it('deve enviar nome, e-mail e senha no cadastro', () => {
    component.alternarModo();
    component.cadastroForm.get('nome')?.setValue('  João  ');
    component.cadastroForm.get('email')?.setValue('  JOAO@TESTE.COM  ');
    component.cadastroForm.get('senha')?.setValue('123456');
    component.cadastroForm.get('confirmarSenha')?.setValue('123456');

    component.cadastrar();

    expect(auth.registrar).toHaveBeenCalledWith('João', 'joao@teste.com', '123456');
    expect(component.modo).toBe('login');
    expect(component.loginForm.get('email')?.value).toBe('joao@teste.com');
  });
});
