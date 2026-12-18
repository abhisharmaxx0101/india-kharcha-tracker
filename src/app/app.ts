import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = 'India Kharcha Tracker';
  protected readonly doneTotal = signal(8916);
  protected readonly comingTotal = signal(2476);

  protected readonly expenseName = signal('');
  protected readonly expenseAmount = signal(0);

  protected readonly expenses = signal([
    { name: 'Sunglasses organizer', amount: 187, status: 'Ho Gaya' },
    { name: 'Shoe rack', amount: 297, status: 'Aane Wala' },
  ]);

  protected addExpense() {
    if (!this.expenseName() || this.expenseAmount() <= 0) {
      return;
    }
    this.expenses.update(list => [
      ...list,
      { name: this.expenseName(), amount: this.expenseAmount(), status: 'Aane Wala' },
    ]);
    this.expenseName.set('');
    this.expenseAmount.set(0);
  }
}
