import { Component, inject, Input } from '@angular/core';
import { Iseries } from '../../interfaces/iseries.interface';
import { SeriesService } from '../../services/series.service';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-series-card',
  styleUrl: './series-card.css',
  templateUrl: './series-card.html',
})
export class SeriesCard {
  @Input() miSerie!: Iseries;
  private serieService = inject(SeriesService);
  private router = inject(Router);

  seeDetails(serie: Iseries) {
    this.router.navigate(['/serie', serie._id]);
  }

  deleteSerie(serie: Iseries) {
    this.serieService.deleteSerie(serie).subscribe({
      next: (respuesta) => {
        console.log('Serie actualuizada correctamente ' + respuesta._id);
      },
      error: (err) => {
        console.log(err.message);
      },
    });
    this.router.navigate(['series']);
  }
}
