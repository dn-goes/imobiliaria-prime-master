export interface Interesse {
  id: number;
  imovelId: number; // Chave estrangeira para o Imovel
  nomeCliente: string;
  emailCliente: string;
  telefoneCliente?: string; // Opcional
  mensagem?: string; // Opcional
  dataInteresse: Date; // A data em que o interesse foi registrado
}
