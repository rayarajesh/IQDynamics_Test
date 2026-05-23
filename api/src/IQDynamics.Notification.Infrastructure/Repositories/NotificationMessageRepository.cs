using IQDynamics.Notification.Application.Abstractions.Repositories;
using IQDynamics.Notification.Domain.Entities;
using IQDynamics.Notification.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace IQDynamics.Notification.Infrastructure.Repositories;

public sealed class NotificationMessageRepository : INotificationMessageRepository
{
    private readonly NotificationDbContext _context;

    public NotificationMessageRepository(NotificationDbContext context)
    {
        _context = context;
    }

    public async Task<IReadOnlyList<NotificationMessage>> GetAllAsync(CancellationToken cancellationToken)
    {
        return await _context.NotificationMessages
            .AsNoTracking()
            .OrderBy(message => message.NotificationMessageId)
            .ToListAsync(cancellationToken);
    }

    public async Task<NotificationMessage?> GetByIdAsync(
        int id,
        bool trackChanges,
        CancellationToken cancellationToken)
    {
        var query = trackChanges
            ? _context.NotificationMessages
            : _context.NotificationMessages.AsNoTracking();

        return await query.FirstOrDefaultAsync(
            message => message.NotificationMessageId == id,
            cancellationToken);
    }

    public async Task AddAsync(NotificationMessage notificationMessage, CancellationToken cancellationToken)
    {
        await _context.NotificationMessages.AddAsync(notificationMessage, cancellationToken);
    }

    public void Remove(NotificationMessage notificationMessage)
    {
        _context.NotificationMessages.Remove(notificationMessage);
    }

    public Task SaveChangesAsync(CancellationToken cancellationToken)
    {
        return _context.SaveChangesAsync(cancellationToken);
    }
}
