using Microsoft.AspNetCore.Identity;

namespace Ephyx.Infrastructure.Data;

public class ApplicationUser : IdentityUser
{
    public string? FullName { get; set; }
}
