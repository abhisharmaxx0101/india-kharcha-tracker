import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { parseVoiceExpense } from '../../utils/voice-parse';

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
  voiceExpense = signal<{ name: string; amount: number } | null>(null);
  private recognition: any = null;

  startVoice() {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      this.voiceText.set('Is browser mein voice nahi chalega');
      return;
    }

    const recognition = new SpeechRecognition();
    this.recognition = recognition;
    recognition.lang = 'en-IN';
    recognition.interimResults = true;


    recognition.onstart = () => this.listening.set(true);
    recognition.onend = () => this.listening.set(false);
    recognition.onerror = (event: any) => {
      this.listening.set(false);
      this.voiceText.set('Error: ' + event.error);
    };

    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      this.voiceText.set(text);
      this.voiceExpense.set(parseVoiceExpense(text));
      if (event.results[0].isFinal) {
        recognition.stop();
      }
    };

    recognition.start();
  }

  saveVoice() {
    this.recognition?.stop();
    const expense = this.voiceExpense();
    if (!expense) {
      return;
    }

    this.expenseAdded.emit(expense);
    this.voiceExpense.set(null);
    this.voiceText.set('');
  }

  cancelVoice() {
    this.recognition?.stop();
    this.voiceExpense.set(null);
    this.voiceText.set('');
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
