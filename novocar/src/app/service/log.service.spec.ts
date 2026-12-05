import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';

import { environment } from '../../environments/environment';
import { TEST_PROVIDERS } from '../testing/test-providers';
import { LogAuditoria } from '../interfaces/log-auditoria';
import { LogService } from './log.service';

describe('LogService', () => {
  let service: LogService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...TEST_PROVIDERS]
    });

    service = TestBed.inject(LogService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('deve consultar GET /log', () => {
    const logs: LogAuditoria[] = [{
      id: 1,
      horario: '2026-12-03T10:30:00',
      id_carro: null,
      veiculo: null,
      id_usuario: 3,
      usuario: 'Ana Admin',
      operacao: 'LOGIN',
      parametros: '{"email":"ana@teste.com"}'
    }];

    let recebidos: LogAuditoria[] | undefined;
    service.listar().subscribe((resposta) => (recebidos = resposta));

    const req = http.expectOne(`${environment.apiUrl}/log`);
    expect(req.request.method).toBe('GET');
    req.flush(logs);

    expect(recebidos?.length).toBe(1);
    expect(recebidos?.[0].usuario).toBe('Ana Admin');
  });
});
