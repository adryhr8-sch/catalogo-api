import { Component, effect, inject, signal } from '@angular/core';
import Personaje from '../../interfaces/personaje';
import { Api } from '../../services/api';
import { Tarjeta } from '../tarjeta/tarjeta';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  imports: [NgTemplateOutlet, Tarjeta, RouterLink],
  selector: 'app-lista',
  styleUrl: './lista.css',
  templateUrl: './lista.html',
})
export class Lista {
  private readonly api = inject(Api);

  private readonly router = inject(Router);
  private readonly aroute = inject(ActivatedRoute);

  readonly personajes = signal<Personaje[]>([]);
  readonly paginas = signal<{ next: string | null; prev: string | null } | null>(null);
  readonly pagina = signal<number>(1);
  readonly cargando = signal<boolean>(false);
  readonly error = signal<string>('');

  irPagina(pasos: number): void {
    this.router.navigate([], {
      queryParams: { pagina: this.pagina() + pasos },
      queryParamsHandling: 'merge',
    });
  }

  constructor() {
    effect(() => {
      this.cargando.set(true);
      this.aroute.queryParamMap.subscribe({
        next: (pmap) => this.pagina.set(Number(pmap.get('pagina') || 1)),
        error: (err) => {
          this.error.set(err);
          return;
        },
        complete: () => this.cargando.set(false),
      });
      this.api.getAll(this.pagina()).subscribe({
        next: (data) => {
          this.personajes.set(data.results);
          this.paginas.set(data.info);
        },
        error: (err) => {
          this.error.set(err);
        },
        complete: () => {
          this.cargando.set(false);
        },
      });
    });
  }
}
