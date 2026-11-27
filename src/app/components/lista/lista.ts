import { Component, inject, OnInit, signal } from '@angular/core';
import Personaje from '../../interfaces/personaje';
import { Api } from '../../services/api';
import { Tarjeta } from '../tarjeta/tarjeta';

@Component({
  imports: [Tarjeta],
  selector: 'app-lista',
  styleUrl: './lista.css',
  templateUrl: './lista.html',
})
export class Lista implements OnInit {
  private readonly api = inject(Api);

  readonly personajes = signal<Personaje[]>([]);
  readonly paginas = signal<{ next: string | null; prev: string | null } | null>(null);
  readonly pagina = signal<number>(1);
  readonly cargando = signal<boolean>(false);
  readonly error = signal<string>('');

  irPagina(pasos: number): void {
    this.pagina.update((p) => p + pasos);
    this.referscar();
  }

  referscar(): void {
    this.api.getAll(this.pagina()).subscribe({
      next: (data) => {
        this.cargando.set(true);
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
  }

  ngOnInit(): void {
    this.referscar();
  }
}
