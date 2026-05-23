using IQDynamics.Notification.Application.Abstractions.Repositories;
using IQDynamics.Notification.Application.Dtos;
using IQDynamics.Notification.Domain.Entities;

namespace IQDynamics.Notification.Application.Services;

public sealed class NotificationMessageService : INotificationMessageService
{
    private readonly INotificationMessageRepository _repository;

    public NotificationMessageService(INotificationMessageRepository repository)
    {
        _repository = repository;
    }

    public async Task<IReadOnlyList<NotificationMessageListItemDto>> GetAllAsync(CancellationToken cancellationToken)
    {
        var messages = await _repository.GetAllAsync(cancellationToken);
        return messages.Select(MapListItem).ToList();
    }

    public async Task<NotificationMessageDetailDto?> GetByIdAsync(int id, CancellationToken cancellationToken)
    {
        var message = await _repository.GetByIdAsync(id, trackChanges: false, cancellationToken);
        return message is null ? null : MapDetail(message);
    }

    public async Task<NotificationMessageDetailDto> CreateAsync(
        UpsertNotificationMessageRequest request,
        CancellationToken cancellationToken)
    {
        var now = DateTimeOffset.UtcNow;
        var message = new NotificationMessage
        {
            CreatedBy = GetChangedBy(request),
            CreatedDate = now
        };

        ApplyRequest(message, request, now, isCreate: true);

        await _repository.AddAsync(message, cancellationToken);
        await _repository.SaveChangesAsync(cancellationToken);

        return MapDetail(message);
    }

    public async Task<NotificationMessageDetailDto?> UpdateAsync(
        int id,
        UpsertNotificationMessageRequest request,
        CancellationToken cancellationToken)
    {
        var message = await _repository.GetByIdAsync(id, trackChanges: true, cancellationToken);
        if (message is null)
        {
            return null;
        }

        ApplyRequest(message, request, DateTimeOffset.UtcNow, isCreate: false);
        await _repository.SaveChangesAsync(cancellationToken);

        return MapDetail(message);
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken)
    {
        var message = await _repository.GetByIdAsync(id, trackChanges: true, cancellationToken);
        if (message is null)
        {
            return false;
        }

        _repository.Remove(message);
        await _repository.SaveChangesAsync(cancellationToken);
        return true;
    }

    private static void ApplyRequest(
        NotificationMessage message,
        UpsertNotificationMessageRequest request,
        DateTimeOffset now,
        bool isCreate)
    {
        var subject = NormalizeText(request.NotificationSubject);
        var heading = NormalizeText(request.NotificationHeading);
        var repeatNotification = NormalizeYesNo(request.RepeatNotification);

        if (string.IsNullOrWhiteSpace(subject))
        {
            subject = heading;
        }

        message.NotificationChannel = NormalizeChannel(request.NotificationChannel);
        message.NotificationHeading = heading;
        message.NotificationBody = NormalizeText(request.NotificationBody);
        message.NotificationFooter = NormalizeText(request.NotificationFooter);
        message.NotificationSubject = subject;
        message.RepeatNotification = repeatNotification;
        message.RepeatEvery = repeatNotification == "Yes" ? request.RepeatEvery : null;
        message.NoOfTimesToRepeat = repeatNotification == "Yes" ? request.NoOfTimesToRepeat : null;
        message.UseDocumentTemplate = NormalizeYesNo(request.UseDocumentTemplate);
        message.DocumentTemplateId = request.DocumentTemplateId;

        if (!isCreate)
        {
            message.UpdatedBy = GetChangedBy(request);
            message.UpdatedDate = now;
        }
    }

    private static NotificationMessageListItemDto MapListItem(NotificationMessage message)
    {
        return new NotificationMessageListItemDto(
            message.NotificationMessageId,
            FormatMessageId(message.NotificationMessageId),
            message.NotificationSubject ?? message.NotificationHeading,
            message.NotificationChannel,
            message.RepeatNotification ?? "No");
    }

    private static NotificationMessageDetailDto MapDetail(NotificationMessage message)
    {
        return new NotificationMessageDetailDto(
            message.NotificationMessageId,
            FormatMessageId(message.NotificationMessageId),
            message.NotificationChannel,
            message.NotificationHeading,
            message.NotificationBody,
            message.NotificationFooter,
            message.NotificationSubject,
            message.RepeatEvery,
            message.NoOfTimesToRepeat,
            message.CreatedBy,
            message.CreatedDate,
            message.UpdatedBy,
            message.UpdatedDate,
            message.RepeatNotification ?? "No",
            message.UseDocumentTemplate ?? "No",
            message.DocumentTemplateId);
    }

    private static string FormatMessageId(int id) => $"N{id:000}";

    private static string GetChangedBy(UpsertNotificationMessageRequest request)
    {
        return string.IsNullOrWhiteSpace(request.ChangedBy) ? "Admin" : request.ChangedBy.Trim();
    }

    private static string NormalizeChannel(string channel)
    {
        var value = channel.Trim().ToUpperInvariant();
        return value is "E" or "M" or "B"
            ? value
            : throw new ArgumentException("NotificationChannel must be E, M, or B.", nameof(channel));
    }

    private static string NormalizeYesNo(string? value)
    {
        return string.Equals(value?.Trim(), "Yes", StringComparison.OrdinalIgnoreCase) ? "Yes" : "No";
    }

    private static string NormalizeText(string? value)
    {
        return value?.Trim() ?? string.Empty;
    }
}
