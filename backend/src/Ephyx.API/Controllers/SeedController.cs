using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Ephyx.Infrastructure.Data;

namespace Ephyx.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SeedController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly UserManager<ApplicationUser> _userManager;

    public SeedController(AppDbContext context, UserManager<ApplicationUser> userManager)
    {
        _context = context;
        _userManager = userManager;
    }

    [HttpPost("force")]
    [AllowAnonymous]
    public async Task<IActionResult> ForceSeed()
    {
        try
        {
            // Delete all existing courses and lessons
            var existingLessons = _context.Lessons.ToList();
            _context.Lessons.RemoveRange(existingLessons);
            
            var existingCourses = _context.Courses.ToList();
            _context.Courses.RemoveRange(existingCourses);
            
            await _context.SaveChangesAsync();

            // Seed data
            await DbInitializer.SeedDataAsync(_context, _userManager);

            var courseCount = _context.Courses.Count();
            return Ok(new { Message = $"Database seeded successfully with {courseCount} courses" });
        }
        catch (Exception ex)
        {
            return BadRequest(new { Message = "Seeding failed", Error = ex.Message });
        }
    }
}
