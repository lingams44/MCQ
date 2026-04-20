import { Component } from '@angular/core';
import { DataService } from '../data.service';

@Component({
  selector: 'app-staff',
  template: `
    <div style="border: 1px solid blue; padding: 10px;">
      <h3>Staff: Upload Question</h3>
      <input #q type="text" placeholder="Question">
      <input #a type="text" placeholder="Option A">
      <input #b type="text" placeholder="Option B">
      <input #ans type="text" placeholder="Correct Answer">
      <button (click)="add(q.value, a.value, b.value, ans.value)">Add Question</button>
      <p>Total Questions: {{ service.questions.length }}</p>
    </div>
  `
})
export class StaffComponent {
  constructor(public service: DataService) {}

  add(q: string, a: string, b: string, ans: string) {
    this.service.questions.push({ text: q, options: [a, b], correctAnswer: ans });
    alert("Question Added!");
  }
}
