import { Component, input } from '@angular/core';
import Personaje from '../../interfaces/personaje';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-tarjeta',
  styleUrl: './tarjeta.css',
  templateUrl: './tarjeta.html',
})
export class Tarjeta {
  readonly personaje = input.required<Personaje>();
}
