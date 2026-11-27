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
  readonly cargando = signal<boolean>(false);
  readonly error = signal<string>('');

  ngOnInit(): void {
    this.api.getAll(1).subscribe({
      next: (data) => {
        this.cargando.set(true);
        this.personajes.set(data.results);
      },
      error: (err) => {
        this.error.set(err);
      },
      complete: () => {
        this.cargando.set(false);
      },
    });
  }
}
