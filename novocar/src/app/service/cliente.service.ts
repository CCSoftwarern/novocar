import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { Cliente, ClienteForm } from '../interfaces/cliente';

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/usuario`;

  /** ADMIN: usuários com perfil CLIENTE. */
  listar(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(`${this.apiUrl}/clientes`);
  }

  /** ADMIN: detalhes de um cliente. */
  buscar(id: number): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.apiUrl}/findById/${id}`);
  }

  /** ADMIN: edita nome/e-mail e, se informada, a senha. */
  atualizar(id: number, dados: ClienteForm): Observable<Cliente> {
    return this.http.put<Cliente>(`${this.apiUrl}/update/${id}`, dados);
  }

  /** ADMIN: exclui o cliente e seus agendamentos. */
  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}`);
  }
}
