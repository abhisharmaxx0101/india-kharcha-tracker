import { Component, computed, input, output, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Expense } from '../../models/expense';
import { iconForExpense } from '../../utils/expense-icons';

@Component({
  imports: [DecimalPipe, FormsModule, DatePipe],
  selector: 'app-expense-list',
  styleUrl: './expense-list.css',
  templateUrl: './expense-list.html',
})
export class ExpenseList {
  expenses = input.required<Expense[]>();

  deleteClicked = output<number>();
  toggleClicked = output<Expense>();

  searchText = signal('');

  filteredExpenses = computed(() => {
    const text = this.searchText().trim().toLowerCase();
    if (!text) {
      return this.expenses();
    }
    return this.expenses().filter(expense =>
      expense.name.toLowerCase().includes(text) ||
      String(expense.amount).includes(text) ||
      expense.status.toLowerCase().includes(text)
    );
  });
  iconFor = iconForExpense;
}
