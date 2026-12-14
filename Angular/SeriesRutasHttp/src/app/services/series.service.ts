import { inject, Service, signal } from '@angular/core';
import { Iseries } from '../interfaces/iseries.interface';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, lastValueFrom, Observable } from 'rxjs';

@Service()
export class SeriesService {
  //private arrSeries = signal<Iseries[]>([]);

  private httpClient = inject(HttpClient);
  private baseUrl: string = 'https://peticiones.online/api/series';

  constructor() {}

  getAllSeries(): Observable<Iseries[]> {
    return this.httpClient.get<Iseries[]>(this.baseUrl);
  }

  //Conversion de Observable a promesa
  getAllSeriesPromise(): Promise<Iseries[]> {
    return lastValueFrom(this.httpClient.get<Iseries[]>(this.baseUrl));
  }

  //metodo para obtener serie por _id
  getSerieById(_id: string): Observable<Iseries> {
    return this.httpClient.get<Iseries>(this.baseUrl + '/' + _id);
    //return this.httpClient.get<Iseries>(`${this.baseUrl}/${_id}`);
  }
  getSerieByIdPromise(_id: string): Promise<Iseries> {
    return lastValueFrom(this.httpClient.get<Iseries>(this.baseUrl + '/' + _id));
    //return lastValueFrom(this.httpClient.get<Iseries>(`${this.baseUrl}/${_id}`));
  }

  //metodos para insertar
  insertSerie(serie: Iseries): Observable<Iseries> {
    return this.httpClient.post<Iseries>(this.baseUrl + '/' + serie._id, serie);
  }

  //metodo para actualizar
  updateSerie(serie: Iseries): Observable<Iseries> {
    return this.httpClient.put<Iseries>(this.baseUrl, serie);
  }

  //metodo para eliminar
  deleteSerie(serie: Iseries): Observable<Iseries> {
    return this.httpClient.delete<Iseries>(this.baseUrl + '/' + serie._id);
  }
}
