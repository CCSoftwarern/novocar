import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { LogAuditoria } from '../interfaces/log-auditoria';

@Injectable({ providedIn: 'root' })
export class LogService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/log`;

  /** ADMIN: histórico de auditoria do próprio backend. */
  listar(): Observable<LogAuditoria[]> {
    return this.http.get<LogAuditoria[]>(this.apiUrl);
  }
}
