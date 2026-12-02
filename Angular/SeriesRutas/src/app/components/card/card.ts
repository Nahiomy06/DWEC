import { Component, inject, Input } from '@angular/core';
import { ISeries } from '../../interfaces/iseries';
import { SeriesService } from '../../services/series-service';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  @Input() miSerie!: ISeries;
  private seriesService = inject(SeriesService);
  private router = inject(Router);

  seeDetails(serie: ISeries) {
    this.router.navigate(['/serie', serie._id]);
  }

  deleteSerie(serie: ISeries) {
    this.seriesService.deleteByTitle(serie.title);
    this.router.navigate(['series']);
  }
}
