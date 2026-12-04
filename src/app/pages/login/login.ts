import { Component, inject, signal } from '@angular/core';
import { Auth } from '../../services/auth';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);

  readonly error = signal<string>('');

  readonly formulario = new FormGroup({
    usuario: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    password: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  onSubmit(): void {
    const form = this.formulario.getRawValue();

    const usuario = form.usuario;
    const password = form.password;

    if (this.auth.login(usuario, password)) {
      this.error.set('');
      this.router.navigate(['admin/']);
    } else {
      this.error.set('Las credenciales no son correctas');
      this.formulario.markAllAsTouched();
    }
  }
}
