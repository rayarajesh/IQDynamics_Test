import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  NotificationMessageDetail,
  NotificationMessageListItem,
  UpsertNotificationMessageRequest,
} from './notification-message.models';

@Injectable({
  providedIn: 'root',
})
export class NotificationMessageService {
  private readonly apiUrl = 'http://localhost:5020/api/notification-messages';

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<NotificationMessageListItem[]> {
    return this.http.get<NotificationMessageListItem[]>(this.apiUrl);
  }

  getById(id: number): Observable<NotificationMessageDetail> {
    return this.http.get<NotificationMessageDetail>(`${this.apiUrl}/${id}`);
  }

  create(request: UpsertNotificationMessageRequest): Observable<NotificationMessageDetail> {
    return this.http.post<NotificationMessageDetail>(this.apiUrl, request);
  }

  update(id: number, request: UpsertNotificationMessageRequest): Observable<NotificationMessageDetail> {
    return this.http.put<NotificationMessageDetail>(`${this.apiUrl}/${id}`, request);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
