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

  listening = signal(false);
  voiceText = signal('');

  startVoice() {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      this.voiceText.set('Is browser mein voice nahi chalega');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'hi-IN';
    recognition.interimResults = false;

    recognition.onstart = () => this.listening.set(true);
    recognition.onend = () => this.listening.set(false);
    recognition.onerror = () => this.listening.set(false);

    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      this.voiceText.set(text);
    };

    recognition.start();
  }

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
