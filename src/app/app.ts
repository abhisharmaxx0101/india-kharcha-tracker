import { Component, signal, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { ExpenseService } from './services/expense.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = 'India Kharcha Tracker';
  private expenseService = inject(ExpenseService);

  constructor() {
    this.loadExpenses();
  }

  loadExpenses() {
    this.expenseService.getExpenses().subscribe((data: any[]) => {
      this.expenses.set(data);
    });
  }

  protected readonly doneTotal = computed(() =>
    this.expenses()
      .filter(e => e.status === 'Ho Gaya')
      .reduce((sum, e) => sum + e.amount, 0)
  );

  protected readonly comingTotal = computed(() =>
    this.expenses()
      .filter(e => e.status === 'Aane Wala')
      .reduce((sum, e) => sum + e.amount, 0)
  );

  protected readonly doneDollars = computed(() => this.doneTotal() / 92.7);
  protected readonly comingDollars = computed(() => this.comingTotal() / 92.7);

  protected deleteExpense(name: string) {
    this.expenses.update(list => list.filter(e => e.name !== name));
  }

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

    const newExpense = {
      name: this.expenseName(),
      amount: this.expenseAmount(),
      status: 'Aane Wala'
    };

    this.expenseService.addExpense(newExpense).subscribe(() => {
      this.loadExpenses();
      this.expenseName.set('');
      this.expenseAmount.set(0);
    });
  }

  protected toggleStatus(name: string) {
    this.expenses.update(list =>
      list.map(e =>
        e.name === name
          ? { ...e, status: e.status === 'Ho Gaya' ? 'Aane Wala' : 'Ho Gaya' }
          : e
      )
    );
  }
}
