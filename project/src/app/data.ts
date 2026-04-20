import { Injectable } from '@angular/core';

// This interface defines what a question looks like
export interface Question {
  text: string;
  options: string[];
  correctAnswer: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  // Our "temporary database" in memory
  questions: Question[] = [];
  studentMark: number | null = null;

  constructor() { }
}
