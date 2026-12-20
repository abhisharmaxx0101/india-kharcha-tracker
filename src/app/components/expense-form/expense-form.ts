import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-expense-form',
  styleUrl: './expense-form.css',
  templateUrl: './expense-form.html',
})
export class ExpenseForm {
  expenseName = signal('');
  expenseAmount = signal<number | null>(null);

  expenseAdded = output<{ name: string; amount: number }>();

  submit() {
    const amount = this.expenseAmount();
    if (!this.expenseName().trim() || !amount || amount <= 0) {
      return;
    }

    this.expenseAdded.emit({
      name: this.expenseName().trim(),
      amount: amount,
    });

    this.expenseName.set('');
    this.expenseAmount.set(null);
  }
}
