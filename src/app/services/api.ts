import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import RespuestaApi from '../interfaces/respuesta-api';
import { catchError, Observable, throwError } from 'rxjs';
import Personaje from '../interfaces/personaje';

@Service()
export class Api {
  private http = inject(HttpClient);
  private url = 'https://rickandmortyapi.com/api/character';

  getAll(pagina = 1): Observable<RespuestaApi> {
    return this.http.get<RespuestaApi>(`${this.url}?page=${pagina}`).pipe(
      catchError((err) => {
        console.error(err);
        return throwError(() => new Error('No se pudo obtener la información'));
      }),
    );
  }

  getById(id: number): Observable<Personaje> {
    return this.http.get<Personaje>(`${this.url}/${id}`);
  }
}
