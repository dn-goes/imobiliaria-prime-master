export interface Usuario {
  id: number;
  nome: string;
  email: string;
  papel: 'corretor' | 'cliente' | 'admin';
  // Adicione outros campos, se necessário, como telefone, data de cadastro, etc.
}
