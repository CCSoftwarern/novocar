/** Usuário com perfil CLIENTE — os clientes que o ADMIN gerencia. */
export interface Cliente {
  id: number;
  nome: string;
  email: string;
  perfil?: string;
}

/** Payload de criação/edição. Na edição, senha vazia mantém a atual. */
export interface ClienteForm {
  nome: string;
  email: string;
  senha: string;
}
