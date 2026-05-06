import { Question, Answer } from './../../shared/models/question.model';
import { DataService } from './../../services/data.service';
import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { NgClass } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-main',
  imports: [NgClass],
  templateUrl: './main.component.html',
})
export class MainComponent implements OnInit {
  data: WritableSignal<Question[]> = signal([]);
  currentQuestion: WritableSignal<any> = signal({});
  level: WritableSignal<1 | 2 | 3 | 4> = signal(1);
  score: WritableSignal<number> = signal(1);

  consumedQuestionsIds: WritableSignal<any[]> = signal([]);
  selectedAnswer: WritableSignal<Answer | null> = signal(null);
  submittedAnswer: WritableSignal<Answer | null> = signal(null);
  isSubmittedAnswer: WritableSignal<boolean> = signal(false);
  isSubmittedAnswerTrue: WritableSignal<boolean> = signal(false);

  constructor(private dataService: DataService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.getData();

    const id = this.route.snapshot.url

    console.log(id);
    
    // this.route.queryParams.subscribe({
    //   next: (res)=> {
    //     console.log(res);
    //   }
    // })
    
    
  }

  getData() {
    this.dataService.getData().subscribe({
      next: (response) => {
        // Filter by level first
        const levelQuestions = response.filter(
          (item: { level: number }) => item.level === this.level()
        );

        // Filter out consumed questions
        const availableQuestions = levelQuestions.filter((item: { id: number }) =>
          !this.consumedQuestionsIds().includes(item.id)
        );

        this.data.set(availableQuestions);

        // Check if there are available questions

        const randomIndex = this.getRandomNumber(0, this.data().length - 1);
        const selectedQuestion = this.data()[randomIndex];
        this.currentQuestion.set(selectedQuestion);
        
        // Add the selected question ID to consumed questions
        this.consumedQuestionsIds.set([
          ...this.consumedQuestionsIds(),
          selectedQuestion.id
        ]);       
      },
    });
  }

  getRandomNumber(min: number, max: number): number {
    min = Math.ceil(min);
    max = Math.floor(max);

    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  selectAnswer(answer: Answer) {
    if (!this.isSubmittedAnswer()) {
      this.selectedAnswer.set(answer);
    }
  }

  submitAnswer() {
    this.submittedAnswer.set(this.selectedAnswer());
    this.isSubmittedAnswer.set(true);

    if (this.submittedAnswer()?.value) {
      this.isSubmittedAnswerTrue.set(true);
    } else {
      this.isSubmittedAnswerTrue.set(false);
    }
  }

  nextQuestion() {
    this.isSubmittedAnswer.set(false);
    this.isSubmittedAnswerTrue.set(false);
    this.selectedAnswer.set(null);
    this.submittedAnswer.set(null);
    this.score.set(this.score() + 1);

    if (this.score() > 12) {
      this.level.set(4);
    } else if (this.score() > 10) {
      this.level.set(3);
    } else if (this.score() > 5) {
      this.level.set(2);
    }

    this.getData();
  }

  resetGame() {
    this.isSubmittedAnswer.set(false);
    this.isSubmittedAnswerTrue.set(false);
    this.selectedAnswer.set(null);
    this.submittedAnswer.set(null);
    this.score.set(1);
    this.level.set(1);
    
    this.consumedQuestionsIds.set([]);

    this.getData();
  }
}