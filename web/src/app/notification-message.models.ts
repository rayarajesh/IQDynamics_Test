export interface NotificationMessageListItem {
  notificationMessageId: number;
  messageId: string;
  notificationSubject: string;
  notificationChannel: string;
  repeatNotification: string;
}

export interface NotificationMessageDetail {
  notificationMessageId: number;
  messageId: string;
  notificationChannel: string;
  notificationHeading: string;
  notificationBody: string;
  notificationFooter: string;
  notificationSubject: string | null;
  repeatEvery: number | null;
  noOfTimesToRepeat: number | null;
  createdBy: string | null;
  createdDate: string | null;
  updatedBy: string | null;
  updatedDate: string | null;
  repeatNotification: string;
  useDocumentTemplate: string;
  documentTemplateId: number | null;
}

export interface UpsertNotificationMessageRequest {
  notificationChannel: string;
  notificationHeading: string;
  notificationBody: string;
  notificationFooter: string;
  notificationSubject: string;
  repeatEvery: number | null;
  noOfTimesToRepeat: number | null;
  repeatNotification: string;
  useDocumentTemplate: string;
  documentTemplateId: number | null;
  changedBy: string;
}
