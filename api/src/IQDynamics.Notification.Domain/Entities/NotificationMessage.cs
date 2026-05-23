namespace IQDynamics.Notification.Domain.Entities;

public sealed class NotificationMessage
{
    public int NotificationMessageId { get; set; }

    public string NotificationChannel { get; set; } = "E";

    public string NotificationHeading { get; set; } = string.Empty;

    public string NotificationBody { get; set; } = string.Empty;

    public string NotificationFooter { get; set; } = string.Empty;

    public string? NotificationSubject { get; set; }

    public int? RepeatEvery { get; set; }

    public int? NoOfTimesToRepeat { get; set; }

    public string? CreatedBy { get; set; }

    public DateTimeOffset? CreatedDate { get; set; }

    public string? UpdatedBy { get; set; }

    public DateTimeOffset? UpdatedDate { get; set; }

    public string? RepeatNotification { get; set; }

    public string? UseDocumentTemplate { get; set; }

    public int? DocumentTemplateId { get; set; }
}
