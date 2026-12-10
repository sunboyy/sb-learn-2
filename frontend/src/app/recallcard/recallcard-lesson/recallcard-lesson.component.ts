import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Card, Lesson, RecallcardService } from '../recallcard.service';
import { ErrorMessageComponent } from '../../shared/error-message/error-message.component';
import { HeaderTextComponent } from '../../shared/header-text/header-text.component';
import { MulticardsComponent } from './multicards/multicards.component';
import { RandomcardsComponent } from './randomcards/randomcards.component';
import { QuizComponent } from './quiz/quiz.component';
import { FormsModule } from '@angular/forms';
import { RoundedButtonComponent } from '../../shared/rounded-button/rounded-button.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-recallcard-lesson',
  templateUrl: './recallcard-lesson.component.html',
  styleUrls: ['./recallcard-lesson.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    ErrorMessageComponent,
    HeaderTextComponent,
    MulticardsComponent,
    RandomcardsComponent,
    QuizComponent,
    FormsModule,
    RoundedButtonComponent,
    TranslatePipe
  ]
})
export class RecallcardLessonComponent implements OnInit {
  lessonId: number;
  currentPlayMode: string;

  lesson: Lesson;
  message = '';
  playMode: string;
  multicardCards: Card[];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private recallcardService: RecallcardService
  ) {}

  ngOnInit(): void {
    this.lessonId = parseInt(this.route.snapshot.paramMap.get('lessonId'), 10);
    this.route.paramMap.subscribe((paramMap) => {
      this.currentPlayMode = paramMap.get('playMode');
      this.playMode = this.currentPlayMode;
    });
    this.recallcardService.getLesson(this.lessonId).subscribe((res) => {
      if (res.success) {
        this.lesson = res.data!;
        this.multicardCards = this.lesson.cards.map((card) => ({ ...card, open: false }));
      } else {
        this.message = res.cause!;
      }
    });
  }

  onChangePlayMode(): void {
    this.router.navigate(['..', this.playMode], {
      relativeTo: this.route
    });
  }
}
