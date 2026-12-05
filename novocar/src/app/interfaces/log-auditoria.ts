export interface LogAuditoria {
  id: number;
  horario: string;
  id_carro: number | null;
  veiculo: string | null;
  id_usuario: number | null;
  usuario: string | null;
  operacao: string;
  parametros: string | null;
}
