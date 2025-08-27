import { TestBed } from '@angular/core/testing';
import { CanActivateChildFn } from '@angular/router';

import { corretorGuard } from './corretor-guard';

describe('corretorGuard', () => {
  const executeGuard: CanActivateChildFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => corretorGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  // Teste que garante que o "guard" foi criado corretamente.
  it('should be created', () => {
    // Passa argumentos vazios para o teste de criação do guard.
    expect(executeGuard(<any>{}, <any>{})).toBeTruthy();
  });

  // Teste para o cenário de sucesso: corretor com senha válida.
  it('should allow access for corretor with valid password', () => {
    const result = executeGuard(
      { user: { role: 'corretor', password: 'valid-password' } } as any,
      {} as any
    );
    expect(result).toBe(true);
  });

  // Teste para o cenário de falha: corretor com senha inválida.
  it('should deny access for corretor with invalid password', () => {
    const result = executeGuard(
      { user: { role: 'corretor', password: 'invalid-password' } } as any,
      {} as any
    );
    expect(result).toBe(false);
  });

  // Teste para o cenário de falha: um usuário que não é corretor.
  it('should deny access for non-corretor roles', () => {
    const result = executeGuard({ user: { role: 'cliente' } } as any, {} as any);
    expect(result).toBe(false);
  });
});
