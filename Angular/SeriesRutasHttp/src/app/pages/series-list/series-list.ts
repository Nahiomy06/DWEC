import { Component, inject, signal } from '@angular/core';
import { SeriesService } from '../../services/series.service';
import { Iseries } from '../../interfaces/iseries.interface';
import { SeriesCard } from '../../components/series-card/series-card';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  imports: [SeriesCard],
  selector: 'app-series-list',
  styleUrl: './series-list.css',
  templateUrl: './series-list.html',
})
export class SeriesList {
  seriesService = inject(SeriesService);

  //arrSeries = signal<Iseries[]>([]);

  series = rxResource({
    stream: () => this.seriesService.getAllSeries(),
  });

  constructor() {}

  /*
  ngOnInit(): void {
    this.seriesService.getAllSeries().subscribe((data: Iseries[]) => {
      this.arrSeries.set(data);
    });
  }

  async ngOnInit(): Promise<void> {
    let arrSeriesAux: Iseries[] = await this.seriesService.getAllSeriesPromise();
    this.arrSeries.set(arrSeriesAux);
  }
  */
}
