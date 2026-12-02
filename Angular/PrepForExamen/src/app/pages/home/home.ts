import { Component } from '@angular/core';
import { Card } from '../../components/card/card';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink, Card],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
