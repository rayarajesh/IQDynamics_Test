import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  LucideAlignCenter,
  LucideAlignJustify,
  LucideAlignLeft,
  LucideAlignRight,
  LucideArrowLeft,
  LucideBadgeDollarSign,
  LucideBold,
  LucideBuilding2,
  LucideCalendar,
  LucideChevronDown,
  LucideCircleUserRound,
  LucideClock,
  LucideClipboardList,
  LucideFilter,
  LucideGlobe,
  LucideGraduationCap,
  LucideHouse,
  LucideItalic,
  LucideLogOut,
  LucideMaximize2,
  LucideMoreVertical,
  LucidePlus,
  LucideSave,
  LucideShield,
  LucideStar,
  LucideTrash2,
  LucideUnderline,
  LucideUserCog,
  LucideUsersRound,
  LucideX,
} from '@lucide/angular';
import {
  NotificationMessageDetail,
  NotificationMessageListItem,
  UpsertNotificationMessageRequest,
} from './notification-message.models';
import { NotificationMessageService } from './notification-message.service';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    LucideAlignCenter,
    LucideAlignJustify,
    LucideAlignLeft,
    LucideAlignRight,
    LucideArrowLeft,
    LucideBadgeDollarSign,
    LucideBold,
    LucideBuilding2,
    LucideCalendar,
    LucideChevronDown,
    LucideCircleUserRound,
    LucideClock,
    LucideClipboardList,
    LucideFilter,
    LucideGlobe,
    LucideGraduationCap,
    LucideHouse,
    LucideItalic,
    LucideLogOut,
    LucideMaximize2,
    LucideMoreVertical,
    LucidePlus,
    LucideSave,
    LucideShield,
    LucideStar,
    LucideTrash2,
    LucideUnderline,
    LucideUserCog,
    LucideUsersRound,
    LucideX,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit, AfterViewInit {
  @ViewChild('messageEditor') private messageEditor?: ElementRef<HTMLElement>;

  private readonly formBuilder = inject(FormBuilder);
  private readonly notificationService = inject(NotificationMessageService);
  private readonly emptyBody = '';
  private nextToastId = 1;

  messages: NotificationMessageListItem[] = [];
  selectedMessageId: number | null = null;
  messageIdFilter = '';
  subjectFilter = '';
  bodyHtml = this.emptyBody;
  selectedFormat = 'p';
  selectedFontSize = '14';
  isEditorFullScreen = false;
  isLoading = false;
  isSaving = false;
  statusMessage = '';
  errorMessage = '';
  toasts: ToastMessage[] = [];

  readonly form = this.formBuilder.group({
    notificationMessageId: [0],
    messageId: [''],
    notificationChannel: ['E', Validators.required],
    notificationHeading: [''],
    notificationSubject: ['', Validators.required],
    notificationBody: [this.emptyBody, Validators.required],
    notificationFooter: [''],
    repeatNotification: ['No'],
    repeatEvery: [null as number | null],
    noOfTimesToRepeat: [null as number | null],
    useDocumentTemplate: ['No'],
    documentTemplateId: [null as number | null],
  });

  ngOnInit(): void {
    this.loadMessages();
  }

  ngAfterViewInit(): void {
    this.writeEditorHtml(this.bodyHtml);
  }

  get filteredMessages(): NotificationMessageListItem[] {
    const messageFilter = this.messageIdFilter.trim().toLowerCase();
    const subjectFilter = this.subjectFilter.trim().toLowerCase();

    return this.messages.filter((message) => {
      const messageIdMatches = message.messageId.toLowerCase().includes(messageFilter);
      const subjectMatches = message.notificationSubject.toLowerCase().includes(subjectFilter);
      return messageIdMatches && subjectMatches;
    });
  }

  get selectedMessageLabel(): string {
    return this.form.controls.messageId.value || 'New';
  }

  get repeatEnabled(): boolean {
    return this.form.controls.repeatNotification.value === 'Yes';
  }

  get isCreateMode(): boolean {
    return this.selectedMessageId === null;
  }

  loadMessages(selectId?: number): void {
    this.isLoading = this.messages.length === 0;
    this.errorMessage = '';

    this.notificationService.getAll().subscribe({
      next: (messages) => {
        this.messages = messages;
        this.isLoading = false;

        const requestedId = selectId ?? this.selectedMessageId ?? messages[0]?.notificationMessageId;
        if (requestedId) {
          this.selectMessage(requestedId);
        } else {
          this.newMessage();
        }
      },
      error: () => {
        this.isLoading = false;
        this.newMessage();
        this.errorMessage = 'Unable to load notification messages. Check the API and SQL Server connection.';
        this.showToast('Unable to load messages', 'Please check the API and database connection.', 'error');
      },
    });
  }

  selectMessage(id: number): void {
    if (this.isSaving) {
      return;
    }

    this.selectedMessageId = id;
    this.errorMessage = '';

    this.notificationService.getById(id).subscribe({
      next: (message) => this.patchForm(message),
      error: () => {
        this.errorMessage = 'Unable to load the selected message.';
        this.showToast('Unable to open message', 'The selected message could not be loaded.', 'error');
      },
    });
  }

  newMessage(): void {
    this.selectedMessageId = null;
    this.statusMessage = '';
    this.errorMessage = '';
    this.bodyHtml = this.emptyBody;
    this.selectedFormat = 'p';
    this.selectedFontSize = '14';

    this.form.reset({
      notificationMessageId: 0,
      messageId: 'Auto',
      notificationChannel: 'E',
      notificationHeading: '',
      notificationSubject: '',
      notificationBody: this.emptyBody,
      notificationFooter: '',
      repeatNotification: 'No',
      repeatEvery: null,
      noOfTimesToRepeat: null,
      useDocumentTemplate: 'No',
      documentTemplateId: null,
    });
    this.writeEditorHtml(this.bodyHtml);

    this.showToast('New message ready', 'Fill the fields and use the save icon to create it.', 'info');
  }

  saveMessage(): void {
    const bodyHtml = this.normalizeEditorHtml(this.bodyHtml);
    const subject = this.form.controls.notificationSubject.value?.trim() ?? '';

    this.form.controls.notificationBody.setValue(bodyHtml);
    this.form.controls.notificationSubject.setValue(subject);
    this.form.controls.notificationHeading.setValue(subject);
    this.bodyHtml = bodyHtml;

    if (this.form.invalid || !this.hasBodyText(bodyHtml)) {
      this.form.markAllAsTouched();
      this.errorMessage = 'Message ID, Subject, Channel, and Message Body are required.';
      this.showToast('Required fields missing', 'Subject and Message Body are required before saving.', 'error');
      return;
    }

    this.isSaving = true;
    this.statusMessage = '';
    this.errorMessage = '';

    const request = this.buildRequest();
    const isUpdate = this.selectedMessageId !== null;
    const save = this.selectedMessageId
      ? this.notificationService.update(this.selectedMessageId, request)
      : this.notificationService.create(request);

    save.subscribe({
      next: (message) => {
        this.isSaving = false;
        this.statusMessage = isUpdate ? 'Updated' : 'Created';
        this.patchForm(message);
        this.upsertListItem(message);
        this.showToast(
          isUpdate ? 'Message updated' : 'Message created',
          `${message.messageId} was saved successfully.`,
          'success');
      },
      error: () => {
        this.isSaving = false;
        this.errorMessage = 'Unable to save the notification message.';
        this.showToast('Save failed', 'The message was not saved. Please try again.', 'error');
      },
    });
  }

  deleteMessage(): void {
    if (!this.selectedMessageId) {
      this.showToast('No message selected', 'Select a row before using delete.', 'info');
      return;
    }

    const selectedId = this.selectedMessageId;
    const selectedLabel = this.form.controls.messageId.value || `N${selectedId.toString().padStart(3, '0')}`;
    this.isSaving = true;
    this.statusMessage = '';
    this.errorMessage = '';

    this.notificationService.delete(selectedId).subscribe({
      next: () => {
        this.isSaving = false;
        this.statusMessage = 'Deleted';
        this.removeListItem(selectedId);
        this.showToast('Message deleted', `${selectedLabel} was removed from the database.`, 'success');
      },
      error: () => {
        this.isSaving = false;
        this.errorMessage = 'Unable to delete the selected message.';
        this.showToast('Delete failed', 'The selected message was not deleted.', 'error');
      },
    });
  }

  setRepeatNotification(enabled: boolean): void {
    this.form.controls.repeatNotification.setValue(enabled ? 'Yes' : 'No');

    if (!enabled) {
      this.form.controls.repeatEvery.setValue(null);
      this.form.controls.noOfTimesToRepeat.setValue(null);
    }
  }

  onBodyInput(event: Event): void {
    const editor = event.target as HTMLElement;
    this.bodyHtml = editor.innerHTML;
    this.form.controls.notificationBody.setValue(this.bodyHtml);
  }

  runEditorCommand(command: EditorCommand, event?: Event): void {
    event?.preventDefault();
    this.focusEditor();
    document.execCommand(command, false);
    this.syncEditorBody();
  }

  applyFormat(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedFormat = value;
    this.focusEditor();
    document.execCommand('formatBlock', false, value);
    this.syncEditorBody();
  }

  applyFontSize(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedFontSize = value;
    const browserSize = this.mapFontSize(value);

    this.focusEditor();
    document.execCommand('fontSize', false, browserSize);
    this.syncEditorBody();
  }

  toggleEditorFullScreen(event?: Event): void {
    event?.preventDefault();
    this.isEditorFullScreen = !this.isEditorFullScreen;
    window.setTimeout(() => this.focusEditor());
  }

  setMessageIdFilter(event: Event): void {
    this.messageIdFilter = (event.target as HTMLInputElement).value;
  }

  setSubjectFilter(event: Event): void {
    this.subjectFilter = (event.target as HTMLInputElement).value;
  }

  dismissToast(id: number): void {
    this.toasts = this.toasts.filter((toast) => toast.id !== id);
  }

  trackMessage(_: number, message: NotificationMessageListItem): number {
    return message.notificationMessageId;
  }

  trackToast(_: number, toast: ToastMessage): number {
    return toast.id;
  }

  private patchForm(message: NotificationMessageDetail): void {
    this.selectedMessageId = message.notificationMessageId;
    this.bodyHtml = message.notificationBody || this.emptyBody;
    this.selectedFormat = 'p';
    this.selectedFontSize = '14';

    this.form.reset({
      notificationMessageId: message.notificationMessageId,
      messageId: message.messageId,
      notificationChannel: message.notificationChannel,
      notificationHeading: message.notificationHeading,
      notificationSubject: message.notificationSubject ?? message.notificationHeading,
      notificationBody: this.bodyHtml,
      notificationFooter: message.notificationFooter,
      repeatNotification: message.repeatNotification,
      repeatEvery: message.repeatEvery,
      noOfTimesToRepeat: message.noOfTimesToRepeat,
      useDocumentTemplate: message.useDocumentTemplate,
      documentTemplateId: message.documentTemplateId,
    });
    this.writeEditorHtml(this.bodyHtml);
  }

  private upsertListItem(message: NotificationMessageDetail): void {
    const item = this.mapDetailToListItem(message);
    const index = this.messages.findIndex(
      (existing) => existing.notificationMessageId === item.notificationMessageId);

    if (index >= 0) {
      this.messages = [
        ...this.messages.slice(0, index),
        item,
        ...this.messages.slice(index + 1),
      ];
      return;
    }

    this.messages = [...this.messages, item].sort(
      (left, right) => left.notificationMessageId - right.notificationMessageId);
  }

  private removeListItem(id: number): void {
    this.messages = this.messages.filter((message) => message.notificationMessageId !== id);

    const nextMessage = this.messages[0];
    if (nextMessage) {
      this.selectMessage(nextMessage.notificationMessageId);
    } else {
      this.newMessage();
    }
  }

  private mapDetailToListItem(message: NotificationMessageDetail): NotificationMessageListItem {
    return {
      notificationMessageId: message.notificationMessageId,
      messageId: message.messageId,
      notificationSubject: message.notificationSubject ?? message.notificationHeading,
      notificationChannel: message.notificationChannel,
      repeatNotification: message.repeatNotification,
    };
  }

  private showToast(title: string, message: string, type: ToastType): void {
    const id = this.nextToastId++;

    this.toasts = [
      ...this.toasts,
      {
        id,
        title,
        message,
        type,
      },
    ];

    window.setTimeout(() => this.dismissToast(id), 4200);
  }

  private focusEditor(): void {
    this.messageEditor?.nativeElement.focus();
  }

  private syncEditorBody(): void {
    const editor = this.messageEditor?.nativeElement;
    if (!editor) {
      return;
    }

    this.bodyHtml = editor.innerHTML;
    this.form.controls.notificationBody.setValue(this.bodyHtml);
  }

  private writeEditorHtml(value: string): void {
    window.setTimeout(() => {
      const editor = this.messageEditor?.nativeElement;
      if (!editor || editor.innerHTML === value) {
        return;
      }

      editor.innerHTML = value;
    });
  }

  private mapFontSize(value: string): string {
    const size = Number(value);

    if (size <= 12) {
      return '2';
    }

    if (size <= 14) {
      return '3';
    }

    if (size <= 16) {
      return '4';
    }

    if (size <= 20) {
      return '5';
    }

    return '6';
  }

  private normalizeEditorHtml(value: string): string {
    const normalized = value
      .replace(/<div><br><\/div>/gi, '')
      .replace(/<p><br><\/p>/gi, '')
      .trim();

    return this.hasBodyText(normalized) ? normalized : '';
  }

  private hasBodyText(value: string): boolean {
    const container = document.createElement('div');
    container.innerHTML = value;
    return (container.textContent ?? '').trim().length > 0;
  }

  private buildRequest(): UpsertNotificationMessageRequest {
    const value = this.form.getRawValue();
    const subject = value.notificationSubject?.trim() || value.notificationHeading?.trim() || '';

    return {
      notificationChannel: value.notificationChannel ?? 'E',
      notificationHeading: subject,
      notificationBody: value.notificationBody ?? '',
      notificationFooter: value.notificationFooter ?? '',
      notificationSubject: subject,
      repeatEvery: value.repeatEvery,
      noOfTimesToRepeat: value.noOfTimesToRepeat,
      repeatNotification: value.repeatNotification ?? 'No',
      useDocumentTemplate: value.useDocumentTemplate ?? 'No',
      documentTemplateId: value.documentTemplateId,
      changedBy: 'Admin',
    };
  }
}

type ToastType = 'success' | 'error' | 'info';

type EditorCommand = 'bold' | 'italic' | 'underline' | 'justifyLeft' | 'justifyCenter' | 'justifyRight' | 'justifyFull';

interface ToastMessage {
  id: number;
  title: string;
  message: string;
  type: ToastType;
}
