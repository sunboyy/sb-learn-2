import { Component, ElementRef, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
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

  courses: Course[] = [];
  lessons: Lesson[] = [];
  members: User[] = [];
  cards: Card[] = [];
  message = '';

  selectedCourse?: Course;
  selectedLesson?: Lesson;
  selectedMember?: User;

  isMeaningVisible = true;

  playMode = '';

  createCardForm = {
    word: '',
    meaning: '',
    wordError: false,
    meaningError: false
  };

  isLoadingCourses = false;
  isLoadingLessons = false;
  isLoadingMembers = false;
  isLoadingCards = false;
  isCreatingCourse = false;
  isCreatingLesson = false;
  isCreatingCard = false;
  isAddingMember = false;
  isRemovingMember = false;
  isRenamingCourseIds = new Set<number>();
  isRenamingLessonIds = new Set<number>();
  isMovingCards = false;
  isDeletingCards = false;
  selectedCardIds = new Set<number>();
  lessonIdToMoveTo = '';

  constructor(
    private recallcardService: RecallcardService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.isLoadingCourses = true;
    this.recallcardService.getAllCourses().subscribe((res) => {
      this.courses = res;
      this.isLoadingCourses = false;
    });
  }

  onClickCourse(course: Course): void {
    if (this.selectedCourse !== course) {
      this.selectedCourse = course;
      this.selectedLesson = undefined;
      this.selectedMember = undefined;
      this.getLessons();
      this.getCourseMembers();
    }
  }

  getLessons(): void {
    if (!this.selectedCourse) {
      return;
    }
    this.lessons = [];
    this.isLoadingLessons = true;
    this.recallcardService.getLessons(this.selectedCourse.id).subscribe((res) => {
      if (res.success) {
        this.lessons = res.data!;
      } else {
        this.message = res.cause!;
      }
      this.isLoadingLessons = false;
    });
  }

  getCourseMembers(): void {
    if (!this.selectedCourse?.isOwner) {
      return;
    }
    this.members = [];
    this.isLoadingMembers = true;
    this.recallcardService.getCourseMembers(this.selectedCourse.id).subscribe((res) => {
      if (res.success) {
        this.members = res.data!;
      } else {
        this.message = res.cause!;
      }
      this.isLoadingMembers = false;
    });
  }

  getCards(): void {
    if (!this.selectedLesson) {
      return;
    }
    this.selectedCardIds.clear();
    this.lessonIdToMoveTo = '';
    this.isLoadingCards = true;
    this.recallcardService.getCards(this.selectedLesson.id).subscribe((res) => {
      if (res.success) {
        this.cards = res.data!;
      } else {
        this.message = res.cause!;
      }
      this.isLoadingCards = false;
    });
  }

  onClickLesson(lesson: Lesson): void {
    if (!this.selectedLesson || this.selectedLesson.id !== lesson.id) {
      this.selectedLesson = lesson;
      this.getCards();
    }
  }

  onClickMember(member: User): void {
    if (this.selectedMember && this.selectedMember.id === member.id) {
      this.selectedMember = undefined;
    } else {
      this.selectedMember = member;
    }
  }

  onAddMember(username: string): void {
    if (!this.selectedCourse) {
      return;
    }
    this.isAddingMember = true;
    this.recallcardService.addCourseMember(this.selectedCourse.id, username).subscribe((res) => {
      if (res.success) {
        this.members.push(res.data!);
      } else {
        this.message = res.cause!;
      }
      this.isAddingMember = false;
    });
  }

  onClickRemoveMember(): void {
    const course = this.selectedCourse;
    const selectedMember = this.selectedMember;
    if (this.isRemovingMember || !course || !selectedMember) {
      return;
    }
    if (confirm('Are you sure you want to remove member ' + selectedMember.username + '?')) {
      this.isRemovingMember = true;
      this.recallcardService
        .removeCourseMember(course.id, selectedMember.username)
        .subscribe((res) => {
          if (res.success) {
            this.members = this.members.filter((member) => member.id !== selectedMember.id);
            this.selectedMember = undefined;
          } else {
            this.message = res.cause!;
          }
          this.isRemovingMember = false;
        });
    }
  }

  onToggleVisiblity(): void {
    this.isMeaningVisible = !this.isMeaningVisible;
  }

  onClickPlay(): void {
    if (!this.selectedLesson) {
      return;
    }
    this.router.navigate(['recallcard', 'lesson', this.selectedLesson.id, this.playMode]);
  }

  onCreateCourse(name: string): void {
    this.isCreatingCourse = true;
    this.recallcardService.createCourse(name).subscribe((res) => {
      this.courses.push(res);
      this.onClickCourse(res);
      this.isCreatingCourse = false;
    });
  }

  onRenameCourse(course: Course, name: string): void {
    this.isRenamingCourseIds.add(course.id);
    this.recallcardService.editCourse(course.id, name).subscribe((res) => {
      this.courses[this.courses.indexOf(course)] = res;
      this.isRenamingCourseIds.delete(course.id);
    });
  }

  onRenameLesson(lesson: Lesson, name: string): void {
    this.isRenamingLessonIds.add(lesson.id);
    this.recallcardService.editLesson(lesson.id, name).subscribe((res) => {
      if (res.success) {
        this.lessons[this.lessons.indexOf(lesson)] = res.data!;
        this.selectedLesson = res.data;
      } else {
        this.message = res.cause!;
      }
      this.isRenamingLessonIds.delete(lesson.id);
    });
  }

  onCreateLesson(course: Course, name: string): void {
    this.isCreatingLesson = true;
    this.recallcardService.createLesson(course.id, name).subscribe((res) => {
      if (res.success) {
        this.lessons.push(res.data!);
        this.onClickLesson(res.data!);
      } else {
        this.message = res.cause!;
      }
      this.isCreatingLesson = false;
    });
  }

  onSelectAllCards(): void {
    if (this.selectedCardIds.size === this.cards.length) {
      this.selectedCardIds.clear();
    } else {
      this.cards.forEach((card) => this.selectedCardIds.add(card.id));
    }
  }

  onSelectCard(card: Card): void {
    if (this.selectedCardIds.has(card.id)) {
      this.selectedCardIds.delete(card.id);
    } else {
      this.selectedCardIds.add(card.id);
    }
  }

  onMoveCards(): void {
    if (this.lessonIdToMoveTo === '' || !this.selectedLesson) {
      return;
    }
    this.isMovingCards = true;
    this.recallcardService
      .moveCards(this.selectedLesson.id, parseInt(this.lessonIdToMoveTo, 10), [
        ...this.selectedCardIds
      ])
      .subscribe((res) => {
        if (res.success) {
          this.getCards();
        } else {
          this.message = res.cause!;
        }
        this.isMovingCards = false;
      });
  }

  onDeleteCards(): void {
    if (
      !this.selectedLesson ||
      !confirm('Are you sure you want to delete ' + this.selectedCardIds.size + ' selected cards?')
    ) {
      return;
    }
    this.isDeletingCards = true;
    this.recallcardService
      .deleteCards(this.selectedLesson.id, [...this.selectedCardIds])
      .subscribe((res) => {
        if (res.success) {
          this.getCards();
        } else {
          this.message = res.cause!;
        }
        this.isDeletingCards = false;
      });
  }

  onCreateCard(): void {
    if (!this.createCardForm.word.trim()) {
      this.createCardForm.wordError = true;
    }
    if (!this.createCardForm.meaning.trim()) {
      this.createCardForm.meaningError = true;
    }
    if (this.createCardForm.wordError || this.createCardForm.meaningError || !this.selectedLesson) {
      return;
    }
    this.isCreatingCard = true;
    this.recallcardService
      .createCard(
        this.selectedLesson.id,
        this.createCardForm.word.trim(),
        this.createCardForm.meaning.trim()
      )
      .subscribe((res) => {
        if (res.success) {
          this.cards.push(res.data!);
          this.createCardForm.word = '';
          this.createCardForm.meaning = '';
          this.wordInput.nativeElement.focus();
        } else {
          this.message = res.cause!;
        }
        this.isCreatingCard = false;
      });
  }

  onTypeCreateCard(): void {
    if (this.createCardForm.word.trim()) {
      this.createCardForm.wordError = false;
    }
    if (this.createCardForm.meaning.trim()) {
      this.createCardForm.meaningError = false;
    }
  }

  onEditCardWord(card: Card, word: string): void {
    this.recallcardService.editCard(card.id, word, '').subscribe((res) => {
      if (res.success) {
        card.word = res.data!.word;
      } else {
        this.message = res.cause!;
      }
    });
  }

  onEditCardMeaning(card: Card, meaning: string): void {
    this.recallcardService.editCard(card.id, '', meaning).subscribe((res) => {
      if (res.success) {
        card.meaning = res.data!.meaning;
      } else {
        this.message = res.cause!;
      }
    });
  }

  get lessonOptions(): RoundedSelectOption[] {
    return this.lessons
      .filter((lesson) => lesson.id !== this.selectedLesson?.id)
      .map((lesson) => ({ value: lesson.id.toString(), label: lesson.name }));
  }
}
