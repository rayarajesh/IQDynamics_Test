using IQDynamics.Notification.Application.Abstractions.Repositories;
using IQDynamics.Notification.Infrastructure.Data;
using IQDynamics.Notification.Infrastructure.Repositories;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using System.Data.Common;

namespace IQDynamics.Notification.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("Connection string 'DefaultConnection' was not found.");

        services.AddDbContext<NotificationDbContext>(options =>
            options.UseSqlServer(TrustServerCertificate(connectionString)));

        services.AddScoped<INotificationMessageRepository, NotificationMessageRepository>();

        return services;
    }

    private static string TrustServerCertificate(string connectionString)
    {
        var builder = new DbConnectionStringBuilder
        {
            ConnectionString = connectionString
        };

        if (!builder.ContainsKey("TrustServerCertificate"))
        {
            builder["TrustServerCertificate"] = true;
        }

        return builder.ConnectionString;
    }
}
