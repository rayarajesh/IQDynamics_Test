USE [IQDynamicsNotificationDb];
GO

DELETE FROM [dbo].[CM05_NOTIFICATIONMESSAGE];
GO

DBCC CHECKIDENT ('[dbo].[CM05_NOTIFICATIONMESSAGE]', RESEED, 0);
GO

SET IDENTITY_INSERT [dbo].[CM05_NOTIFICATIONMESSAGE] ON;

INSERT INTO [dbo].[CM05_NOTIFICATIONMESSAGE]
(
    [NotificationMessageID],
    [NotificationChannel],
    [NotificationHeading],
    [NotificationBody],
    [NotificationFooter],
    [NotificationSubject],
    [RepeatEvery],
    [NoOfTimesToRepeat],
    [CreatedBy],
    [CreatedDate],
    [UpdatedBy],
    [UpdatedDate],
    [RepeatNotification],
    [UseDocumentTemplate],
    [DocumentTemplateID]
)
VALUES
(1, 'E', 'IqCloud Password Reset', '<p>We''ve received a request to reset your IqCloud Password.</p><p>Here is your new password:<br><strong>(Generate new password)</strong></p>', '', 'IqCloud Password Reset', NULL, NULL, 'Admin', SYSDATETIMEOFFSET(), NULL, NULL, 'No', 'No', NULL),
(2, 'E', 'Subject 2', '<p>Subject 2 notification body.</p>', '', 'Subject 2', NULL, NULL, 'Admin', SYSDATETIMEOFFSET(), NULL, NULL, 'No', 'No', NULL),
(3, 'E', 'Subject 3', '<p>Subject 3 notification body.</p>', '', 'Subject 3', NULL, NULL, 'Admin', SYSDATETIMEOFFSET(), NULL, NULL, 'No', 'No', NULL),
(4, 'E', 'Subject 4', '<p>Subject 4 notification body.</p>', '', 'Subject 4', NULL, NULL, 'Admin', SYSDATETIMEOFFSET(), NULL, NULL, 'No', 'No', NULL);

SET IDENTITY_INSERT [dbo].[CM05_NOTIFICATIONMESSAGE] OFF;
GO

DBCC CHECKIDENT ('[dbo].[CM05_NOTIFICATIONMESSAGE]', RESEED, 4);
GO
