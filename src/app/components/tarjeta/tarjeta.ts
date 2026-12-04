import { Component, input } from '@angular/core';
import Personaje from '../../interfaces/personaje';

@Component({
  imports: [],
  selector: 'app-tarjeta',
  styleUrl: './tarjeta.css',
  templateUrl: './tarjeta.html',
})
export class Tarjeta {
  readonly personaje = input.required<Personaje>();
}
