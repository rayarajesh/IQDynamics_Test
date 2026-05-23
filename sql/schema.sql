IF DB_ID(N'IQDynamicsNotificationDb') IS NULL
BEGIN
    CREATE DATABASE [IQDynamicsNotificationDb];
END;
GO

USE [IQDynamicsNotificationDb];
GO

IF OBJECT_ID(N'[dbo].[CM05_NOTIFICATIONMESSAGE]', N'U') IS NULL
BEGIN
    CREATE TABLE [dbo].[CM05_NOTIFICATIONMESSAGE](
        [NotificationMessageID] [int] IDENTITY(1,1) NOT NULL,
        [NotificationChannel] [varchar](1) NOT NULL,
        [NotificationHeading] [varchar](max) NOT NULL,
        [NotificationBody] [varchar](max) NOT NULL,
        [NotificationFooter] [varchar](max) NOT NULL,
        [NotificationSubject] [varchar](max) NULL,
        [RepeatEvery] [int] NULL,
        [NoOfTimesToRepeat] [int] NULL,
        [CreatedBy] [varchar](50) NULL,
        [CreatedDate] [datetimeoffset](7) NULL,
        [UpdatedBy] [varchar](50) NULL,
        [UpdatedDate] [datetimeoffset](7) NULL,
        [RepeatNotification] [varchar](50) NULL,
        [UseDocumentTemplate] [varchar](3) NULL,
        [DocumentTemplateID] [int] NULL,
        PRIMARY KEY ([NotificationMessageID])
    );
END;
GO

IF NOT EXISTS (SELECT 1 FROM [dbo].[CM05_NOTIFICATIONMESSAGE] WHERE [NotificationMessageID] = 1)
BEGIN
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
    (1, 'E', 'IqCloud Password Reset', '<p>We''ve received a request to reset your IqCloud Password.</p><p>Here is your new password:<br><strong>(Generate new password)</strong></p>', '', 'IqCloud Password Reset', NULL, NULL, 'Admin', SYSDATETIMEOFFSET(), NULL, NULL, 'No', 'No', NULL);

    SET IDENTITY_INSERT [dbo].[CM05_NOTIFICATIONMESSAGE] OFF;
END;
GO

IF NOT EXISTS (SELECT 1 FROM [dbo].[CM05_NOTIFICATIONMESSAGE] WHERE [NotificationMessageID] = 2)
BEGIN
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
    (2, 'E', 'Subject 2', '<p>Subject 2 notification body.</p>', '', 'Subject 2', NULL, NULL, 'Admin', SYSDATETIMEOFFSET(), NULL, NULL, 'No', 'No', NULL);

    SET IDENTITY_INSERT [dbo].[CM05_NOTIFICATIONMESSAGE] OFF;
END;
GO

IF NOT EXISTS (SELECT 1 FROM [dbo].[CM05_NOTIFICATIONMESSAGE] WHERE [NotificationMessageID] = 3)
BEGIN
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
    (3, 'E', 'Subject 3', '<p>Subject 3 notification body.</p>', '', 'Subject 3', NULL, NULL, 'Admin', SYSDATETIMEOFFSET(), NULL, NULL, 'No', 'No', NULL);

    SET IDENTITY_INSERT [dbo].[CM05_NOTIFICATIONMESSAGE] OFF;
END;
GO

IF NOT EXISTS (SELECT 1 FROM [dbo].[CM05_NOTIFICATIONMESSAGE] WHERE [NotificationMessageID] = 4)
BEGIN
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
    (4, 'E', 'Subject 4', '<p>Subject 4 notification body.</p>', '', 'Subject 4', NULL, NULL, 'Admin', SYSDATETIMEOFFSET(), NULL, NULL, 'No', 'No', NULL);

    SET IDENTITY_INSERT [dbo].[CM05_NOTIFICATIONMESSAGE] OFF;
END;
GO

DECLARE @CurrentMaxNotificationMessageID int =
    (SELECT ISNULL(MAX([NotificationMessageID]), 0) FROM [dbo].[CM05_NOTIFICATIONMESSAGE]);

DBCC CHECKIDENT ('[dbo].[CM05_NOTIFICATIONMESSAGE]', RESEED, @CurrentMaxNotificationMessageID);
GO
