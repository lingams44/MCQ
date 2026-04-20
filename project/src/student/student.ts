import { Component } from '@angular/core';
import { DataService } from '../data.service';

@Component({
  selector: 'app-student',
  template: `
    <div style="border: 1px solid green; padding: 10px; margin-top: 10px;">
      <h3>Student: Take Exam</h3>
      <div *ngFor="let q of service.questions; let i = index">
        <p>{{i+1}}. {{ q.text }}</p>
        <input type="radio" [name]="i" (change)="answers[i] = q.options[0]"> {{q.options[0]}}
        <input type="radio" [name]="i" (change)="answers[i] = q.options[1]"> {{q.options[1]}}
      </div>
      <button (click)="submit()">Submit Exam</button>
    </div>
  `
})
export class StudentComponent {
  answers: string[] = [];
  constructor(public service: DataService) {}

  submit() {
    let score = 0;
    this.service.questions.forEach((q, i) => {
      if (q.correctAnswer === this.answers[i]) score++;
    });
    this.service.studentMark = score;
    alert("Exam Submitted!");
  }
}
