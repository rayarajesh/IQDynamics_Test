using IQDynamics.Notification.Application.Services;
using Microsoft.Extensions.DependencyInjection;

namespace IQDynamics.Notification.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddScoped<INotificationMessageService, NotificationMessageService>();
        return services;
    }
}
