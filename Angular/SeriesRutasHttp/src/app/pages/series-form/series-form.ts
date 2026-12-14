import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SeriesService } from '../../services/series.service';
import { Iseries } from '../../interfaces/iseries.interface';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-series-form',
  styleUrl: './series-form.css',
  templateUrl: './series-form.html',
})
export class SeriesForm {
  serieForm: FormGroup;

  serieService = inject(SeriesService);
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  isNew = computed(() => !this._id());
  _id = input<string>();

  serie = rxResource({
    params: () => this._id(),
    stream: ({ params: _id }) => this.serieService.getSerieById(_id),
  });

  constructor() {
    this.serieForm = new FormGroup(
      {
        id: new FormControl(null, []),
        title: new FormControl(null, [Validators.required]),
        creator: new FormControl(null, [Validators.required]),
        rating: new FormControl(null, [Validators.required, Validators.min(0), Validators.max(10)]),
        dates: new FormControl(null, [Validators.required]),
        image: new FormControl(null, [Validators.required]),
        channel: new FormControl(null, [Validators.required]),
      },
      [],
    );

    effect(() => {
      const s = this.serie.value();
      if (s) {
        this.serieForm.patchValue(s);
        console.log;
      }
    });
  }

  getDataForm() {
    let serie = this.serieForm.value as Iseries;
    if (this.isNew()) {
      serie.id = -1;
      //Llamar al servicio para insertar
      this.serieService.insertSerie(serie).subscribe({
        next: (respuesta) => {
          console.log('Serie insertada correctamente ' + respuesta._id);
        },
        error: (err) => {
          console.log(err.message);
        },
      });
    } else {
      //llamar al servicio para actualizar
      this.serieService.updateSerie(serie).subscribe({
        next: (respuesta) => {
          console.log('Serie actualuizada correctamente ' + respuesta._id);
        },
        error: (err) => {
          console.log(err.message);
        },
      });
    }

    this.serieForm.reset();
    this.router.navigate(['series']);
  }

  //Observables
  /*ngOnInit(): void {
    this.activatedRoute.params.subscribe((params: any) => {
      let _id: string = params._id;
      if (_id != undefined) {
        //pedir al servicio la serie _id
        this.isNew = false;
        let serie = signal<Iseries>({
          _id: '',
          id: -1,
          title: '',
          creator: '',
          rating: -1,
          dates: '',
          image: '',
          channel: '',
        });
        this.serieService.getSerieById(_id).subscribe((data: Iseries) => {
          serie.set(data);
          console.log(serie);

          //cargar formulario
          this.serieForm = new FormGroup(
            {
              id: new FormControl(serie().id, []),
              title: new FormControl(serie().title, [Validators.required]),
              creator: new FormControl(serie().creator, [Validators.required]),
              rating: new FormControl(serie().rating, [
                Validators.required,
                Validators.min(0),
                Validators.max(10),
              ]),
              dates: new FormControl(serie().dates, [Validators.required]),
              image: new FormControl(serie().image, [Validators.required]),
              channel: new FormControl(serie().channel, [Validators.required]),
            },
            [],
          );
        });
      }
    });
  }
  */

  //Pomesas
  ngOnInit(): void {
    this.activatedRoute.params.subscribe(async (params: any) => {
      let _id: string = params._id;
      if (_id != undefined) {
        //pedir al servicio la serie _id
        let serie = signal<Iseries>({
          _id: '',
          id: -1,
          title: '',
          creator: '',
          rating: -1,
          dates: '',
          image: '',
          channel: '',
        });

        serie.set(await this.serieService.getSerieByIdPromise(_id));

        //cargar formulario
        this.serieForm = new FormGroup(
          {
            id: new FormControl(serie().id, []),
            title: new FormControl(serie().title, [Validators.required]),
            creator: new FormControl(serie().creator, [Validators.required]),
            rating: new FormControl(serie().rating, [
              Validators.required,
              Validators.min(0),
              Validators.max(10),
            ]),
            dates: new FormControl(serie().dates, [Validators.required]),
            image: new FormControl(serie().image, [Validators.required]),
            channel: new FormControl(serie().channel, [Validators.required]),
          },
          [],
        );
      }
    });
  }
}
