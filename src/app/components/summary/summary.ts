import { Component, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';

@Component({
  imports: [DecimalPipe],
  selector: 'app-summary',
  styleUrl: './summary.css',
  templateUrl: './summary.html',
})
export class Summary {
  doneTotal = input.required<number>();
  doneDollars = input.required<number>();
  comingTotal = input.required<number>();
  comingDollars = input.required<number>();
}
