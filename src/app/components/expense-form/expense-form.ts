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
  expenseAmount = signal(0);

  expenseAdded = output<{ name: string; amount: number }>();

  submit() {
    if (!this.expenseName().trim() || this.expenseAmount() <= 0) {
      return;
    }

    this.expenseAdded.emit({
      name: this.expenseName().trim(),
      amount: this.expenseAmount(),
    });

    this.expenseName.set('');
    this.expenseAmount.set(0);
  }
}
