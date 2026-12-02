import { SeriesService } from './../../services/series-service';
import { Component, inject } from '@angular/core';
import { ISeries } from '../../interfaces/iseries';
import { Card } from '../../components/card/card';

@Component({
  imports: [Card],
  selector: 'app-series-list',
  styleUrl: './series-list.css',
  templateUrl: './series-list.html',
})
export class SeriesList {
  arraySeries: ISeries[];
  private seriesServices = inject(SeriesService);

  constructor() {
    this.arraySeries = [];
  }

  ngOnInit(): void {
    this.arraySeries = this.seriesServices.getAllSeries();
  }
}
