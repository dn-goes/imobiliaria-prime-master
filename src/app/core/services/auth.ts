import { Injectable } from '@angular/core';
import { Usuario } from '../../models/usuario.model'; // Caminho corrigido

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly CORRETOR_PASSWORD = 'sua-senha-secreta';

  constructor() {}

  isCorretor(password: string): boolean {
    return password === this.CORRETOR_PASSWORD;
  }
}
