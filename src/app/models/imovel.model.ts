export interface Imovel {
  id: number;
  titulo: string;
  endereco: string;
  cidade: string;
  estado: string;
  cep: string;
  preco: number;
  quartos: number;
  banheiros: number;
  area: number; // Em metros quadrados
  descricao: string;
  status: 'disponível' | 'vendido' | 'alugado';
  // Pode adicionar mais campos, como ano de construção, etc.
  imagens: string[]; // URLs das imagens
}
