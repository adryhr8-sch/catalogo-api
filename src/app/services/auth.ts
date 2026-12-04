import { Service, signal } from '@angular/core';

@Service()
export class Auth {
  isLoggedIn = signal<boolean>(localStorage.getItem('sesion') === 'true');
  login(usuario: string, password: string): boolean {
    const ok: boolean = usuario === 'admin' && password === '1234';
    if (ok) {
      localStorage.setItem('sesion', 'true');
      this.isLoggedIn.set(true);
    }
    return ok;
  }
  logout(): void {
    localStorage.removeItem('sesion');
    this.isLoggedIn.set(false);
  }
}
