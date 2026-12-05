import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TEST_PROVIDERS } from '../../testing/test-providers';
import { LogsComponent } from '../logs/logs.component';
import { MainComponent } from './main.component';

describe('MainComponent', () => {
  let component: MainComponent;
  let fixture: ComponentFixture<MainComponent>;

  beforeEach(async () => {
    localStorage.clear();
    localStorage.setItem('perfil', 'CLIENTE');

    await TestBed.configureTestingModule({
      imports: [MainComponent],
      providers: [...TEST_PROVIDERS]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('deve exibir a aba de logs no menu do ADMIN', () => {
    localStorage.setItem('perfil', 'ADMIN');

    const admin = TestBed.createComponent(MainComponent);
    admin.detectChanges();

    const grupo = admin.componentInstance.itensMenu.find((item) => item.label === 'Administração');
    expect(grupo).toBeTruthy();
    expect(grupo?.items?.some((item) => item.label === 'Logs')).toBeTrue();
  });

  it('não deve exibir a aba de logs para o CLIENTE', () => {
    expect(component.isAdmin).toBeFalse();
    expect(component.itensMenu.some((item) => item.label === 'Administração')).toBeFalse();
  });

  it('deve bloquear a abertura da aba de logs para o CLIENTE', () => {
    component.abrirAba('logs', 'Logs de auditoria', LogsComponent);

    expect(component.abasAbertas.some((aba) => aba.id === 'logs')).toBeFalse();
  });

  it('deve abrir a aba de logs para o ADMIN', () => {
    localStorage.setItem('perfil', 'ADMIN');

    const admin = TestBed.createComponent(MainComponent);
    admin.detectChanges();

    admin.componentInstance.abrirAba('logs', 'Logs de auditoria', LogsComponent);

    expect(admin.componentInstance.abasAbertas.length).toBe(1);
    expect(admin.componentInstance.abasAbertas[0].id).toBe('logs');
  });
});
