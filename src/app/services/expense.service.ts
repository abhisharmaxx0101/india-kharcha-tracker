import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
  private http = inject(HttpClient);
  private apiUrl = 'https://kharcha-backend-4ym2.onrender.com/api/expenses';

  getExpenses() {
    return this.http.get<any[]>(this.apiUrl);
  }

  addExpense(expense: any) {
    return this.http.post<any>(this.apiUrl, expense);
  }

  deleteExpense(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  updateExpense(id: number, expense: any) {
    return this.http.put<any>(`${this.apiUrl}/${id}`, expense);
  }
}
