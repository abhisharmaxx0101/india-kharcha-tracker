import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
  private http = inject(HttpClient);
  private apiUrl = 'https://kharcha-backend-4ym2.onrender.com/api/expenses';

  private headers() {
    return { headers: { 'X-App-Key': sessionStorage.getItem('appKey') || '' } };
  }

  getExpenses() {
    return this.http.get<any[]>(this.apiUrl, this.headers());
  }

  addExpense(expense: any) {
    return this.http.post<any>(this.apiUrl, expense, this.headers());
  }

  deleteExpense(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`, this.headers());
  }

  updateExpense(id: number, expense: any) {
    return this.http.put<any>(`${this.apiUrl}/${id}`, expense, this.headers());
  }
}
