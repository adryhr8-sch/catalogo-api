import { Component, inject, signal } from '@angular/core';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-admin',
  styleUrl: './admin.css',
  templateUrl: './admin.html',
})
export class Admin {
  readonly auth = inject(Auth);
  private readonly router = inject(Router);

  readonly datos = signal<string>('');
  readonly hayCambios = signal<boolean>(false);

  readonly formulario = new FormGroup({
    datos: new FormControl<string>('', { nonNullable: true }),
  });

  onSubmit(): void {
    const datos = this.formulario.getRawValue().datos!.trim();

    this.datos.set(datos);
    this.hayCambios.set(datos !== '');
  }

  cerrar(): void {
    this.router.navigate(['login/']).then((b) => {
      if (b) this.auth.logout();
    });
  }
}
