import { Component } from '@angular/core';
import { Card } from '../../components/card/card';

@Component({
  imports: [Card],
  selector: 'app-cards-gallery',
  styleUrl: './cards-gallery.css',
  templateUrl: './cards-gallery.html',
})
export class CardsGallery {
  cards = [
    {
      title: 'Vinilo Clásico',
      description: 'Edición especial con carátula de época y sonido cálido.',
      image:
        'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=600&q=75',
      badge: 'Top',
      badgeClass: 'bg-red',
      meta: 'Disponible',
    },
    {
      title: 'Tipografía Editorial',
      description: 'Retículas limpias y contraste equilibrado para lectura cómoda.',
      image:
        'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=75',
      badge: 'Diseño',
      badgeClass: 'bg-dandelion',
      meta: 'Archivo 2026',
    },
    {
      title: 'Sillón Mid-Century',
      description: 'Madera cálida y líneas simples inspiradas en los años 60.',
      image: '',
      badge: 'Hogar',
      badgeClass: 'bg-copper',
      meta: 'Sin imagen (opcional)',
    },
    {
      title: 'Guía de Estilo',
      description: 'Reglas mínimas de color y espaciado para todo el proyecto.',
      image: '',
      badge: 'Sistema',
      badgeClass: 'bg-cornflower',
      meta: '5 colores base',
    },
  ];
}
