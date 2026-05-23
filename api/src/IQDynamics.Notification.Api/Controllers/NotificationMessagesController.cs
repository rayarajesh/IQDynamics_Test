using IQDynamics.Notification.Application.Dtos;
using IQDynamics.Notification.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace IQDynamics.Notification.Api.Controllers;

[ApiController]
[Route("api/notification-messages")]
public sealed class NotificationMessagesController : ControllerBase
{
    private readonly INotificationMessageService _service;

    public NotificationMessagesController(INotificationMessageService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<NotificationMessageListItemDto>>> GetAll(
        CancellationToken cancellationToken)
    {
        var messages = await _service.GetAllAsync(cancellationToken);
        return Ok(messages);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<NotificationMessageDetailDto>> GetById(
        int id,
        CancellationToken cancellationToken)
    {
        var message = await _service.GetByIdAsync(id, cancellationToken);
        return message is null ? NotFound() : Ok(message);
    }

    [HttpPost]
    public async Task<ActionResult<NotificationMessageDetailDto>> Create(
        UpsertNotificationMessageRequest request,
        CancellationToken cancellationToken)
    {
        var message = await _service.CreateAsync(request, cancellationToken);
        return CreatedAtAction(nameof(GetById), new { id = message.NotificationMessageId }, message);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<NotificationMessageDetailDto>> Update(
        int id,
        UpsertNotificationMessageRequest request,
        CancellationToken cancellationToken)
    {
        var message = await _service.UpdateAsync(id, request, cancellationToken);
        return message is null ? NotFound() : Ok(message);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
    {
        var deleted = await _service.DeleteAsync(id, cancellationToken);
        return deleted ? NoContent() : NotFound();
    }
}
