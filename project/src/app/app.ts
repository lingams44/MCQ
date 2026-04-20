import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// 1. Add these imports (Check your folder paths!)
import { StaffComponent } from './staff/staff.component'; 
import { StudentComponent } from './student/student.component';
import { ResultComponent } from './result/result.component';

@Component({
  selector: 'app-root',
  standalone: true,
  // 2. Add them to this array
  imports: [RouterOutlet, StaffComponent, StudentComponent, ResultComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent { }
