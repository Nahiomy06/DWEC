import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  @Input() title = '';
  @Input() description = '';
  @Input() image = '';
  @Input() badge = '';
  @Input() badgeClass = 'bg-dandelion';
  @Input() meta = '';
  @Input() actionText = 'Ver más';
  @Input() actionLink = '/home';
}
