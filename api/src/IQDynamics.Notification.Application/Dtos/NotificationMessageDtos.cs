using System.ComponentModel.DataAnnotations;

namespace IQDynamics.Notification.Application.Dtos;

public sealed record NotificationMessageListItemDto(
    int NotificationMessageId,
    string MessageId,
    string NotificationSubject,
    string NotificationChannel,
    string RepeatNotification);

public sealed record NotificationMessageDetailDto(
    int NotificationMessageId,
    string MessageId,
    string NotificationChannel,
    string NotificationHeading,
    string NotificationBody,
    string NotificationFooter,
    string? NotificationSubject,
    int? RepeatEvery,
    int? NoOfTimesToRepeat,
    string? CreatedBy,
    DateTimeOffset? CreatedDate,
    string? UpdatedBy,
    DateTimeOffset? UpdatedDate,
    string RepeatNotification,
    string UseDocumentTemplate,
    int? DocumentTemplateId);

public sealed class UpsertNotificationMessageRequest
{
    [Required]
    [RegularExpression("^[EMBemb]$", ErrorMessage = "NotificationChannel must be E, M, or B.")]
    public string NotificationChannel { get; set; } = "E";

    [Required]
    public string NotificationHeading { get; set; } = string.Empty;

    [Required]
    public string NotificationBody { get; set; } = string.Empty;

    public string NotificationFooter { get; set; } = string.Empty;

    public string? NotificationSubject { get; set; }

    [Range(1, int.MaxValue)]
    public int? RepeatEvery { get; set; }

    [Range(1, int.MaxValue)]
    public int? NoOfTimesToRepeat { get; set; }

    public string? RepeatNotification { get; set; } = "No";

    [RegularExpression("^(Yes|No)?$", ErrorMessage = "UseDocumentTemplate must be Yes or No.")]
    public string? UseDocumentTemplate { get; set; } = "No";

    public int? DocumentTemplateId { get; set; }

    public string? ChangedBy { get; set; }
}
