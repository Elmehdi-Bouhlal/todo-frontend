import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GlobalSpinner } from './shared/ui/global-spinner/global-spinner';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GlobalSpinner],
  templateUrl: './app.html',
  styleUrl: './app.css',
})

export class App {}
