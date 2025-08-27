import { Injectable } from '@angular/core';
import { Imovel } from '../../models/imovel.model';

@Injectable({
  providedIn: 'root',
})
export class ImovelService {
  private imoveis: Imovel[] = [
    // Dados de exemplo para começar
    {
      id: 1,
      titulo: 'Apartamento com vista para o mar',
      endereco: 'Rua das Gaivotas, 100',
      cidade: 'Florianópolis',
      estado: 'SC',
      cep: '88000-000',
      preco: 750000,
      quartos: 2,
      banheiros: 2,
      area: 120,
      descricao:
        'Lindo apartamento com sacada e vista panorâmica para o mar, em área nobre da cidade.',
      status: 'disponível',
      imagens: ['url-da-imagem-1.jpg', 'url-da-imagem-2.jpg'],
    },
    {
      id: 2,
      titulo: 'Casa moderna em condomínio fechado',
      endereco: 'Avenida dos Pássaros, 50',
      cidade: 'São Paulo',
      estado: 'SP',
      cep: '01000-000',
      preco: 1500000,
      quartos: 4,
      banheiros: 3,
      area: 250,
      descricao:
        'Casa de alto padrão com 4 suítes, piscina e área gourmet completa. Segurança 24h.',
      status: 'disponível',
      imagens: ['url-da-imagem-3.jpg', 'url-da-imagem-4.jpg'],
    },
  ];

  constructor() {}

  getImoveis(): Imovel[] {
    return this.imoveis;
  }

  getImovelById(id: number): Imovel | undefined {
    return this.imoveis.find((imovel) => imovel.id === id);
  }

  adicionarImovel(imovel: Imovel): void {
    // Simula a adição de um novo imóvel com um ID incremental
    const novoId = this.imoveis.length > 0 ? Math.max(...this.imoveis.map((i) => i.id)) + 1 : 1;
    imovel.id = novoId;
    this.imoveis.push(imovel);
  }

  atualizarImovel(imovelAtualizado: Imovel): void {
    const index = this.imoveis.findIndex((imovel) => imovel.id === imovelAtualizado.id);
    if (index !== -1) {
      this.imoveis[index] = imovelAtualizado;
    }
  }

  removerImovel(id: number): void {
    this.imoveis = this.imoveis.filter((imovel) => imovel.id !== id);
  }
}
