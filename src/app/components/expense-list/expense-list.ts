import { Component, input, output } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Expense } from '../../models/expense';

@Component({
  imports: [DecimalPipe],
  selector: 'app-expense-list',
  styleUrl: './expense-list.css',
  templateUrl: './expense-list.html',
})
export class ExpenseList {
  expenses = input.required<Expense[]>();

  deleteClicked = output<number>();
  toggleClicked = output<Expense>();
}
