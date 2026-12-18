import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = 'India Kharcha Tracker';
  protected readonly doneTotal = signal(8916);
  protected readonly comingTotal = signal(2476);
}
