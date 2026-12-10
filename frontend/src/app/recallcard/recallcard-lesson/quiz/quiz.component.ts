import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Card } from '../../recallcard.service';
import { TransparentButtonComponent } from '../../../shared/transparent-button/transparent-button.component';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';

interface CardWithAnswer extends Card {
  answer: string;
}

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [TransparentButtonComponent, FormsModule, TranslatePipe]
})
export class QuizComponent implements OnInit {
  @Input({ required: true })
  cards!: Card[];

  isSwapped = false;
  cardsWithAnswer: CardWithAnswer[] = [];
  currentIndex = 0;
  isShowingResult = false;
  answer = '';

  ngOnInit(): void {
    for (const card of this.cards) {
      this.cardsWithAnswer.push({ ...card, answer: '' });
    }
    this.onRestart();
  }

  onEnter(): void {
    if (!this.isShowingResult && this.answer) {
      this.isShowingResult = true;
      this.currentCard.answer = this.answer;
    } else if (this.isShowingResult) {
      this.isShowingResult = false;
      this.currentIndex++;
      this.answer = '';
    }
  }

  onToggleSwap(): void {
    this.isSwapped = !this.isSwapped;
    this.shuffleCards();
  }

  onRestart(): void {
    this.cardsWithAnswer.forEach((card) => (card.answer = ''));
    this.shuffleCards();
    this.currentIndex = 0;
  }

  getCorrectAnswer(card: CardWithAnswer): string {
    return this.isSwapped ? card.word : card.meaning;
  }

  get isCurrentCardCorrect(): boolean {
    return this.getCorrectAnswer(this.currentCard) === this.currentCard.answer.trim();
  }

  get currentCard(): CardWithAnswer {
    return this.cardsWithAnswer[this.currentIndex];
  }

  get numCorrect(): number {
    return this.cardsWithAnswer.filter((card) => this.getCorrectAnswer(card) === card.answer.trim())
      .length;
  }

  get totalAnswered(): number {
    return this.cardsWithAnswer.filter((card) => card.answer).length;
  }

  private shuffleCards(): void {
    for (let i = this.cardsWithAnswer.length; i > 0; i--) {
      const randomIndex = Math.floor(Math.random() * i);
      const temp = this.cardsWithAnswer[i - 1];
      this.cardsWithAnswer[i - 1] = this.cardsWithAnswer[randomIndex];
      this.cardsWithAnswer[randomIndex] = temp;
    }
  }
}
