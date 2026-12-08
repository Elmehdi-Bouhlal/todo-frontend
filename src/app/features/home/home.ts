import { Component } from '@angular/core';
import { Hero } from './hero/hero';
import { Review } from './review/review';

@Component({
  imports: [Hero, Review],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
