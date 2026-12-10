import {
  Component,
  ElementRef,
  OnInit,
  ViewChild,
  ChangeDetectionStrategy,
  computed,
  signal
} from '@angular/core';
import { Router } from '@angular/router';
import { Card, Course, Lesson, RecallcardService, User } from '../recallcard.service';
import { animate, style, transition, trigger } from '@angular/animations';
import {
  RoundedSelectOption,
  RoundedSelectComponent
} from '../../shared/rounded-select/rounded-select.component';
import { ErrorMessageComponent } from '../../shared/error-message/error-message.component';
import { HeaderTextComponent } from '../../shared/header-text/header-text.component';
import { MediumLoadingComponent } from '../../shared/medium-loading/medium-loading.component';
import { ListEditableButtonItemComponent } from '../../shared/list-editable-button-item/list-editable-button-item.component';
import { ListButtonItemComponent } from '../../shared/list-button-item/list-button-item.component';
import { ListCreateItemComponent } from '../../shared/list-create-item/list-create-item.component';
import { SmallLoadingComponent } from '../../shared/small-loading/small-loading.component';
import { CheckboxComponent } from '../../shared/checkbox/checkbox.component';
import { EditableTextComponent } from '../../shared/editable-text/editable-text.component';
import { CreateButtonComponent } from '../../shared/create-button/create-button.component';
import { FormsModule } from '@angular/forms';
import { RoundedButtonComponent } from '../../shared/rounded-button/rounded-button.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-recallcard-learn',
  templateUrl: './recallcard-learn.component.html',
  styleUrls: ['./recallcard-learn.component.scss'],
  animations: [
    trigger('cards', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.2s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        style({ opacity: 1, transform: 'translateX(0)' }),
        animate('0.2s ease-in', style({ opacity: 0, transform: 'translateX(300px)' }))
      ])
    ]),
    trigger('operations', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-20px)' }),
        animate('0.2s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        style({ opacity: 1, transform: 'translateX(0)' }),
        animate('0.2s ease-in', style({ opacity: 0, transform: 'translateY(-20px)' }))
      ])
    ])
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    ErrorMessageComponent,
    HeaderTextComponent,
    MediumLoadingComponent,
    ListEditableButtonItemComponent,
    ListButtonItemComponent,
    ListCreateItemComponent,
    SmallLoadingComponent,
    RoundedSelectComponent,
    CheckboxComponent,
    EditableTextComponent,
    CreateButtonComponent,
    FormsModule,
    RoundedButtonComponent,
    TranslatePipe
  ]
})
export class RecallcardLearnComponent implements OnInit {
  @ViewChild('wordInput')
  wordInput!: ElementRef;

  courses = signal<Course[]>([]);
  lessons = signal<Lesson[]>([]);
  members = signal<User[]>([]);
  cards = signal<Card[]>([]);
  message = signal('');

  selectedCourse = signal<Course | undefined>(undefined);
  selectedLesson = signal<Lesson | undefined>(undefined);
  selectedMember = signal<User | undefined>(undefined);

  isOwner = computed(() => this.selectedCourse()?.isOwner ?? false);

  isMeaningVisible = signal(true);

  playMode = signal('');

  newCardWord = signal('');
  newCardMeaning = signal('');
  newCardWordError = signal(false);
  newCardMeaningError = signal(false);

  isLoadingCourses = signal(false);
  isLoadingLessons = signal(false);
  isLoadingMembers = signal(false);
  isLoadingCards = signal(false);
  isCreatingCourse = signal(false);
  isCreatingLesson = signal(false);
  isCreatingCard = signal(false);
  isAddingMember = signal(false);
  isRemovingMember = signal(false);
  isRenamingCourseIds = signal(new Set<number>());
  isRenamingLessonIds = signal(new Set<number>());
  isMovingCards = signal(false);
  isDeletingCards = signal(false);
  selectedCardIds = signal(new Set<number>());
  lessonIdToMoveTo = signal('');

  lessonOptions = computed<RoundedSelectOption[]>(() =>
    this.lessons()
      .filter((lesson) => lesson.id !== this.selectedLesson()?.id)
      .map((lesson) => ({ value: lesson.id.toString(), label: lesson.name }))
  );

  constructor(
    private recallcardService: RecallcardService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.isLoadingCourses.set(true);
    this.recallcardService.getAllCourses().subscribe((res) => {
      this.courses.set(res);
      this.isLoadingCourses.set(false);
    });
  }

  onClickCourse(course: Course): void {
    if (this.selectedCourse()?.id !== course.id) {
      this.selectedCourse.set(course);
      this.selectedLesson.set(undefined);
      this.selectedMember.set(undefined);
      this.getLessons();
      this.getCourseMembers();
    }
  }

  getLessons(): void {
    const course = this.selectedCourse();
    if (!course) {
      return;
    }
    this.lessons.set([]);
    this.isLoadingLessons.set(true);
    this.recallcardService.getLessons(course.id).subscribe((res) => {
      if (res.success) {
        this.lessons.set(res.data!);
      } else {
        this.message.set(res.cause!);
      }
      this.isLoadingLessons.set(false);
    });
  }

  getCourseMembers(): void {
    const course = this.selectedCourse();
    if (!course?.isOwner) {
      return;
    }
    this.members.set([]);
    this.isLoadingMembers.set(true);
    this.recallcardService.getCourseMembers(course.id).subscribe((res) => {
      if (res.success) {
        this.members.set(res.data!);
      } else {
        this.message.set(res.cause!);
      }
      this.isLoadingMembers.set(false);
    });
  }

  getCards(): void {
    const lesson = this.selectedLesson();
    if (!lesson) {
      return;
    }
    this.selectedCardIds.set(new Set());
    this.lessonIdToMoveTo.set('');
    this.isLoadingCards.set(true);
    this.recallcardService.getCards(lesson.id).subscribe((res) => {
      if (res.success) {
        this.cards.set(res.data!);
      } else {
        this.message.set(res.cause!);
      }
      this.isLoadingCards.set(false);
    });
  }

  onClickLesson(lesson: Lesson): void {
    if (this.selectedLesson()?.id !== lesson.id) {
      this.selectedLesson.set(lesson);
      this.getCards();
    }
  }

  onClickMember(member: User): void {
    if (this.selectedMember()?.id === member.id) {
      this.selectedMember.set(undefined);
    } else {
      this.selectedMember.set(member);
    }
  }

  onAddMember(username: string): void {
    const course = this.selectedCourse();
    if (!course) {
      return;
    }
    this.isAddingMember.set(true);
    this.recallcardService.addCourseMember(course.id, username).subscribe((res) => {
      if (res.success) {
        this.members.update((members) => [...members, res.data!]);
      } else {
        this.message.set(res.cause!);
      }
      this.isAddingMember.set(false);
    });
  }

  onClickRemoveMember(): void {
    const course = this.selectedCourse();
    const selectedMember = this.selectedMember();
    if (this.isRemovingMember() || !course || !selectedMember) {
      return;
    }
    if (confirm('Are you sure you want to remove member ' + selectedMember.username + '?')) {
      this.isRemovingMember.set(true);
      this.recallcardService
        .removeCourseMember(course.id, selectedMember.username)
        .subscribe((res) => {
          if (res.success) {
            this.members.update((members) =>
              members.filter((member) => member.id !== selectedMember.id)
            );
            this.selectedMember.set(undefined);
          } else {
            this.message.set(res.cause!);
          }
          this.isRemovingMember.set(false);
        });
    }
  }

  onToggleVisiblity(): void {
    this.isMeaningVisible.update((visible) => !visible);
  }

  onClickPlay(): void {
    const lesson = this.selectedLesson();
    if (!lesson) {
      return;
    }
    this.router.navigate(['recallcard', 'lesson', lesson.id, this.playMode()]);
  }

  onCreateCourse(name: string): void {
    this.isCreatingCourse.set(true);
    this.recallcardService.createCourse(name).subscribe((res) => {
      this.courses.update((courses) => [...courses, res]);
      this.onClickCourse(res);
      this.isCreatingCourse.set(false);
    });
  }

  onRenameCourse(course: Course, name: string): void {
    this.isRenamingCourseIds.update((ids) => new Set(ids).add(course.id));
    this.recallcardService.editCourse(course.id, name).subscribe((res) => {
      this.courses.update((courses) => courses.map((c) => (c.id === course.id ? res : c)));
      this.isRenamingCourseIds.update((ids) => withoutId(ids, course.id));
    });
  }

  onRenameLesson(lesson: Lesson, name: string): void {
    this.isRenamingLessonIds.update((ids) => new Set(ids).add(lesson.id));
    this.recallcardService.editLesson(lesson.id, name).subscribe((res) => {
      if (res.success) {
        const renamed = res.data!;
        this.lessons.update((lessons) => lessons.map((l) => (l.id === lesson.id ? renamed : l)));
        this.selectedLesson.set(renamed);
      } else {
        this.message.set(res.cause!);
      }
      this.isRenamingLessonIds.update((ids) => withoutId(ids, lesson.id));
    });
  }

  onCreateLesson(course: Course, name: string): void {
    this.isCreatingLesson.set(true);
    this.recallcardService.createLesson(course.id, name).subscribe((res) => {
      if (res.success) {
        this.lessons.update((lessons) => [...lessons, res.data!]);
        this.onClickLesson(res.data!);
      } else {
        this.message.set(res.cause!);
      }
      this.isCreatingLesson.set(false);
    });
  }

  onSelectAllCards(): void {
    if (this.selectedCardIds().size === this.cards().length) {
      this.selectedCardIds.set(new Set());
    } else {
      this.selectedCardIds.set(new Set(this.cards().map((card) => card.id)));
    }
  }

  onSelectCard(card: Card): void {
    if (this.selectedCardIds().has(card.id)) {
      this.selectedCardIds.update((ids) => withoutId(ids, card.id));
    } else {
      this.selectedCardIds.update((ids) => new Set(ids).add(card.id));
    }
  }

  onMoveCards(): void {
    const lesson = this.selectedLesson();
    if (this.lessonIdToMoveTo() === '' || !lesson) {
      return;
    }
    this.isMovingCards.set(true);
    this.recallcardService
      .moveCards(lesson.id, parseInt(this.lessonIdToMoveTo(), 10), [...this.selectedCardIds()])
      .subscribe((res) => {
        if (res.success) {
          this.getCards();
        } else {
          this.message.set(res.cause!);
        }
        this.isMovingCards.set(false);
      });
  }

  onDeleteCards(): void {
    const lesson = this.selectedLesson();
    if (
      !lesson ||
      !confirm('Are you sure you want to delete ' + this.selectedCardIds().size + ' selected cards?')
    ) {
      return;
    }
    this.isDeletingCards.set(true);
    this.recallcardService.deleteCards(lesson.id, [...this.selectedCardIds()]).subscribe((res) => {
      if (res.success) {
        this.getCards();
      } else {
        this.message.set(res.cause!);
      }
      this.isDeletingCards.set(false);
    });
  }

  onCreateCard(): void {
    const word = this.newCardWord().trim();
    const meaning = this.newCardMeaning().trim();
    if (!word) {
      this.newCardWordError.set(true);
    }
    if (!meaning) {
      this.newCardMeaningError.set(true);
    }
    const lesson = this.selectedLesson();
    if (this.newCardWordError() || this.newCardMeaningError() || !lesson) {
      return;
    }
    this.isCreatingCard.set(true);
    this.recallcardService.createCard(lesson.id, word, meaning).subscribe((res) => {
      if (res.success) {
        this.cards.update((cards) => [...cards, res.data!]);
        this.newCardWord.set('');
        this.newCardMeaning.set('');
        this.wordInput.nativeElement.focus();
      } else {
        this.message.set(res.cause!);
      }
      this.isCreatingCard.set(false);
    });
  }

  onTypeCreateCard(): void {
    if (this.newCardWord().trim()) {
      this.newCardWordError.set(false);
    }
    if (this.newCardMeaning().trim()) {
      this.newCardMeaningError.set(false);
    }
  }

  onEditCardWord(card: Card, word: string): void {
    this.recallcardService.editCard(card.id, word, '').subscribe((res) => {
      if (res.success) {
        this.replaceCard(card.id, { word: res.data!.word });
      } else {
        this.message.set(res.cause!);
      }
    });
  }

  onEditCardMeaning(card: Card, meaning: string): void {
    this.recallcardService.editCard(card.id, '', meaning).subscribe((res) => {
      if (res.success) {
        this.replaceCard(card.id, { meaning: res.data!.meaning });
      } else {
        this.message.set(res.cause!);
      }
    });
  }

  private replaceCard(cardId: number, changes: Partial<Card>): void {
    this.cards.update((cards) =>
      cards.map((card) => (card.id === cardId ? { ...card, ...changes } : card))
    );
  }
}

function withoutId(ids: Set<number>, id: number): Set<number> {
  const next = new Set(ids);
  next.delete(id);
  return next;
}
