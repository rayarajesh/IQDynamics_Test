using IQDynamics.Notification.Domain.Entities;

namespace IQDynamics.Notification.Application.Abstractions.Repositories;

public interface INotificationMessageRepository
{
    Task<IReadOnlyList<NotificationMessage>> GetAllAsync(CancellationToken cancellationToken);

    Task<NotificationMessage?> GetByIdAsync(int id, bool trackChanges, CancellationToken cancellationToken);

    Task AddAsync(NotificationMessage notificationMessage, CancellationToken cancellationToken);

    void Remove(NotificationMessage notificationMessage);

    Task SaveChangesAsync(CancellationToken cancellationToken);
}
