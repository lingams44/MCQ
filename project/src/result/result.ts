import { Component } from '@angular/core';
import { DataService } from '../data.service'; // This goes UP to the app folder

@Component({
  selector: 'app-result',
  template: `
    <div style="background: #f0f0f0; padding: 10px; margin-top: 10px;">
      <h3>Final Evaluation</h3>
      <p *ngIf="service.studentMark !== null">
        The Student Scored: <b>{{ service.studentMark }} / {{ service.questions.length }}</b>
      </p>
    </div>
  `
})
export class ResultComponent {
  constructor(public service: DataService) {}
}
