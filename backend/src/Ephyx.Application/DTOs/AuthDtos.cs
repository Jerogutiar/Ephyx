namespace Ephyx.Application.DTOs;

public record RegisterDto(string Email, string Password, string? FullName = null);

public record LoginDto(string Email, string Password);

public record AuthResponseDto(string Token, string Email, DateTime ExpiresAt);
