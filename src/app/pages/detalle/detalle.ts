import { Component, effect, inject, input, signal } from '@angular/core';
import Personaje from '../../interfaces/personaje';
import { Api } from '../../services/api';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-detalle',
  styleUrl: './detalle.css',
  templateUrl: './detalle.html',
})
export class Detalle {
  private readonly api = inject(Api);

  readonly router = inject(Router);

  readonly id = input.required<string>();

  readonly cargando = signal<boolean>(false);
  readonly personaje = signal<Personaje | null>(null);
  readonly error = signal<string>('');

  constructor() {
    effect(() => {
      this.cargando.set(true);
      this.api.getById(Number(this.id())).subscribe({
        next: (p) => this.personaje.set(p),
        error: (err) => this.error.set(err),
        complete: () => this.cargando.set(false),
      });
    });
  }
}
