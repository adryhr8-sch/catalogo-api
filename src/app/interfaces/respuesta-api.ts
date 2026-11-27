import Personaje from './personaje';

export default interface RespuestaApi {
  info: { count: number; pages: number; next: string | null; prev: string | null };
  results: Personaje[];
}
