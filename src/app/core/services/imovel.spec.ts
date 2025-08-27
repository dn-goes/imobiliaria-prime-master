import { TestBed } from '@angular/core/testing';
import { ImovelService } from './imovel.service'; // Linha corrigida
import { Imovel } from '../../models/imovel.model';

describe('ImovelService', () => {
  let service: ImovelService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ImovelService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return a list of properties', () => {
    const imoveis = service.getImoveis();
    expect(imoveis.length).toBeGreaterThan(0);
    expect(imoveis[0].id).toBe(1);
  });

  it('should add a new property', () => {
    const newImovel: Imovel = {
      id: 0,
      titulo: 'Casa de Teste',
      endereco: 'Rua do Teste',
      cidade: 'Teste',
      estado: 'TS',
      cep: '00000-000',
      preco: 100000,
      quartos: 1,
      banheiros: 1,
      area: 50,
      descricao: 'Descrição de teste',
      status: 'disponível',
      imagens: [],
    };
    const initialCount = service.getImoveis().length;
    service.adicionarImovel(newImovel);
    expect(service.getImoveis().length).toBe(initialCount + 1);
  });

  it('should find a property by ID', () => {
    const imovel = service.getImovelById(1);
    expect(imovel).toBeDefined();
    expect(imovel?.id).toBe(1);
  });

  it('should update an existing property', () => {
    const imovelToUpdate = { ...service.getImovelById(1)! };
    imovelToUpdate.titulo = 'Apartamento Atualizado';
    service.atualizarImovel(imovelToUpdate);
    const updatedImovel = service.getImovelById(1);
    expect(updatedImovel?.titulo).toBe('Apartamento Atualizado');
  });
});
