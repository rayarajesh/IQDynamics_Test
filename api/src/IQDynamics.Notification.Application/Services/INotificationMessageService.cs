using IQDynamics.Notification.Application.Dtos;

namespace IQDynamics.Notification.Application.Services;

public interface INotificationMessageService
{
    Task<IReadOnlyList<NotificationMessageListItemDto>> GetAllAsync(CancellationToken cancellationToken);

    Task<NotificationMessageDetailDto?> GetByIdAsync(int id, CancellationToken cancellationToken);

    Task<NotificationMessageDetailDto> CreateAsync(UpsertNotificationMessageRequest request, CancellationToken cancellationToken);

    Task<NotificationMessageDetailDto?> UpdateAsync(int id, UpsertNotificationMessageRequest request, CancellationToken cancellationToken);

    Task<bool> DeleteAsync(int id, CancellationToken cancellationToken);
}
