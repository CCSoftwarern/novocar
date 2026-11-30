import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface RespostaLogin {
  token: string;
  tipo: string;
  perfil: string;
  nome: string;
  email: string;
}

@Injectable({ providedIn: 'root' })
export class AutenticacaoService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/auth`;

  /** login usa somente e-mail; nome de usuário não é mais aceito */
  login(email: string, senha: string): Observable<RespostaLogin> {
    return this.http.post<RespostaLogin>(`${this.apiUrl}/login`, { email, senha });
  }

  // cadastro público: o backend sempre cria com perfil CLIENTE
  registrar(nome: string, email: string, senha: string): Observable<string> {
    return this.http.post(`${this.apiUrl}/register`, { nome, email, senha }, { responseType: 'text' });
  }
}
