import { Component, signal, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from './services/expense.service';
import { DecimalPipe } from '@angular/common';
import { Header } from './components/header/header';
import { Summary } from './components/summary/summary';
import { ExpenseList } from './components/expense-list/expense-list';
import { Expense } from './models/expense';
import { ExpenseForm } from './components/expense-form/expense-form';

@Component({
  selector: 'app-root',
  imports: [FormsModule, DecimalPipe, Header, Summary, ExpenseForm, ExpenseList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = 'India Kharcha Tracker';
  private expenseService = inject(ExpenseService);

  constructor() {
    this.loadExpenses();
  }

  protected loadExpenses() {
    this.loading.set(true);
    this.expenseService.getExpenses().subscribe({
      next: (data) => {
        this.expenses.set(data);
        this.unlocked.set(true);
        this.pinError.set('');
        this.loading.set(false);
      },
      error: () => {
        this.unlocked.set(false);
        this.loading.set(false);
        if (this.pin()) {
          this.pinError.set('PIN galat hai');
        }
      },
    });
  }

  unlock() {
    sessionStorage.setItem('appKey', this.pin());
    this.pinError.set('');
    this.loadExpenses();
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
  protected readonly expenses = signal<Expense[]>([]);
  protected readonly pin = signal('');
  protected readonly unlocked = signal(false);
  protected readonly pinError = signal('');
  protected readonly loading = signal(false);

  protected addExpense(data: { name: string; amount: number }) {
    const newExpense = {
      name: data.name,
      amount: data.amount,
      status: 'Aane Wala',
    };

    this.expenseService.addExpense(newExpense).subscribe(() => {
      this.loadExpenses();
    });
  }

  deleteExpense(id: number) {
    this.expenseService.deleteExpense(id).subscribe(() => {
      this.loadExpenses();
    });
  }

  logout() {
    sessionStorage.removeItem('appKey');
    this.pin.set('');
    this.expenses.set([]);
    this.unlocked.set(false);
  }

  toggleStatus(expense: Expense) {
    const updatedExpense = {
      ...expense,
      status: expense.status === 'Ho Gaya' ? 'Aane Wala' : 'Ho Gaya'
    };

    this.expenseService.updateExpense(expense.id, updatedExpense).subscribe(() => {
      this.loadExpenses();
    });
  }
}
