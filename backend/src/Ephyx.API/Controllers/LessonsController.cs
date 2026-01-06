using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Ephyx.Application.DTOs;
using Ephyx.Application.Interfaces;

namespace Ephyx.API.Controllers;

[ApiController]
[Route("api/courses/{courseId:guid}/[controller]")]
public class LessonsController : ControllerBase
{
    private readonly ILessonService _lessonService;

    public LessonsController(ILessonService lessonService)
    {
        _lessonService = lessonService;
    }

    [HttpGet]
    [AllowAnonymous]
    public async Task<IActionResult> GetByCourse(Guid courseId)
    {
        var lessons = await _lessonService.GetByCourseIdAsync(courseId);
        return Ok(lessons);
    }

    [HttpGet("{id:guid}")]
    [AllowAnonymous]
    public async Task<IActionResult> GetById(Guid courseId, Guid id)
    {
        var lesson = await _lessonService.GetByIdAsync(id);
        if (lesson == null || lesson.CourseId != courseId) return NotFound();
        return Ok(lesson);
    }

    [HttpPost]
    [Authorize]
    public async Task<IActionResult> Create(Guid courseId, [FromBody] CreateLessonDto dto)
    {
        try
        {
            var lesson = await _lessonService.CreateAsync(courseId, dto);
            return CreatedAtAction(nameof(GetById), new { courseId, id = lesson.Id }, lesson);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { Message = ex.Message });
        }
    }

    [HttpPut("{id:guid}")]
    [Authorize]
    public async Task<IActionResult> Update(Guid courseId, Guid id, [FromBody] UpdateLessonDto dto)
    {
        var existingLesson = await _lessonService.GetByIdAsync(id);
        if (existingLesson == null || existingLesson.CourseId != courseId) return NotFound();

        var lesson = await _lessonService.UpdateAsync(id, dto);
        return Ok(lesson);
    }

    [HttpDelete("{id:guid}")]
    [Authorize]
    public async Task<IActionResult> Delete(Guid courseId, Guid id)
    {
        var lesson = await _lessonService.GetByIdAsync(id);
        if (lesson == null || lesson.CourseId != courseId) return NotFound();

        await _lessonService.DeleteAsync(id);
        return NoContent();
    }

    [HttpPatch("{id:guid}/reorder")]
    [Authorize]
    public async Task<IActionResult> Reorder(Guid courseId, Guid id, [FromBody] ReorderLessonDto dto)
    {
        var lesson = await _lessonService.GetByIdAsync(id);
        if (lesson == null || lesson.CourseId != courseId) return NotFound();

        var result = await _lessonService.ReorderAsync(id, dto);
        if (!result) return BadRequest(new { Message = "Failed to reorder lesson" });
        
        return Ok(new { Message = "Lesson reordered successfully" });
    }
}
