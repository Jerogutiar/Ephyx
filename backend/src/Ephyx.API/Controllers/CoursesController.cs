using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Ephyx.Application.DTOs;
using Ephyx.Application.Interfaces;
using Ephyx.Domain.Enums;

namespace Ephyx.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CoursesController : ControllerBase
{
    private readonly ICourseService _courseService;

    public CoursesController(ICourseService courseService)
    {
        _courseService = courseService;
    }

    [HttpGet]
    [AllowAnonymous]
    public async Task<IActionResult> GetAll()
    {
        var result = await _courseService.SearchAsync(null, CourseStatus.Published, 1, 100);
        return Ok(result.Items);
    }

    [HttpGet("search")]
    [AllowAnonymous]
    public async Task<IActionResult> Search(
        [FromQuery] string? q,
        [FromQuery] string? status,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 10)
    {
        CourseStatus? statusEnum = null;
        if (!string.IsNullOrEmpty(status) && Enum.TryParse<CourseStatus>(status, true, out var parsed))
        {
            statusEnum = parsed;
        }
        else
        {
            // If user is authenticated (admin), allow seeing all courses (null status) by default
            // If user is anonymous, enforce Published status
            if (User.Identity?.IsAuthenticated != true)
            {
                statusEnum = CourseStatus.Published;
            }
        }

        var result = await _courseService.SearchAsync(q, statusEnum, page, pageSize);
        return Ok(result);
    }

    [HttpGet("{id:guid}")]
    [AllowAnonymous]
    public async Task<IActionResult> GetById(Guid id)
    {
        var course = await _courseService.GetByIdAsync(id);
        if (course == null) return NotFound();
        return Ok(course);
    }

    [HttpGet("{id:guid}/summary")]
    [AllowAnonymous]
    public async Task<IActionResult> GetSummary(Guid id)
    {
        var summary = await _courseService.GetSummaryAsync(id);
        if (summary == null) return NotFound();
        return Ok(summary);
    }

    [HttpPost]
    [Authorize]
    public async Task<IActionResult> Create([FromBody] CreateCourseDto dto)
    {
        var course = await _courseService.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = course.Id }, course);
    }

    [HttpPut("{id:guid}")]
    [Authorize]
    public async Task<IActionResult> Update(Guid id, [FromBody] UpdateCourseDto dto)
    {
        var course = await _courseService.UpdateAsync(id, dto);
        if (course == null) return NotFound();
        return Ok(course);
    }

    [HttpDelete("{id:guid}")]
    [Authorize]
    public async Task<IActionResult> Delete(Guid id)
    {
        var result = await _courseService.DeleteAsync(id);
        if (!result) return NotFound();
        return NoContent();
    }

    [HttpPatch("{id:guid}/publish")]
    [Authorize]
    public async Task<IActionResult> Publish(Guid id)
    {
        try
        {
            var result = await _courseService.PublishAsync(id);
            if (!result) return NotFound();
            return Ok(new { Message = "Course published successfully" });
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { Message = ex.Message });
        }
    }

    [HttpPatch("{id:guid}/unpublish")]
    [Authorize]
    public async Task<IActionResult> Unpublish(Guid id)
    {
        var result = await _courseService.UnpublishAsync(id);
        if (!result) return NotFound();
        return Ok(new { Message = "Course unpublished successfully" });
    }
}
