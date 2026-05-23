using IQDynamics.Notification.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace IQDynamics.Notification.Infrastructure.Data;

public sealed class NotificationDbContext : DbContext
{
    public NotificationDbContext(DbContextOptions<NotificationDbContext> options)
        : base(options)
    {
    }

    public DbSet<NotificationMessage> NotificationMessages => Set<NotificationMessage>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<NotificationMessage>(entity =>
        {
            entity.ToTable("CM05_NOTIFICATIONMESSAGE", "dbo");

            entity.HasKey(message => message.NotificationMessageId);

            entity.Property(message => message.NotificationMessageId)
                .HasColumnName("NotificationMessageID")
                .ValueGeneratedOnAdd();

            entity.Property(message => message.NotificationChannel)
                .HasColumnType("varchar(1)")
                .IsRequired();

            entity.Property(message => message.NotificationHeading)
                .HasColumnType("varchar(max)")
                .IsRequired();

            entity.Property(message => message.NotificationBody)
                .HasColumnType("varchar(max)")
                .IsRequired();

            entity.Property(message => message.NotificationFooter)
                .HasColumnType("varchar(max)")
                .IsRequired();

            entity.Property(message => message.NotificationSubject)
                .HasColumnType("varchar(max)");

            entity.Property(message => message.CreatedBy)
                .HasColumnType("varchar(50)");

            entity.Property(message => message.CreatedDate)
                .HasColumnType("datetimeoffset(7)");

            entity.Property(message => message.UpdatedBy)
                .HasColumnType("varchar(50)");

            entity.Property(message => message.UpdatedDate)
                .HasColumnType("datetimeoffset(7)");

            entity.Property(message => message.RepeatNotification)
                .HasColumnType("varchar(50)");

            entity.Property(message => message.UseDocumentTemplate)
                .HasColumnType("varchar(3)");

            entity.Property(message => message.DocumentTemplateId)
                .HasColumnName("DocumentTemplateID");
        });
    }
}
