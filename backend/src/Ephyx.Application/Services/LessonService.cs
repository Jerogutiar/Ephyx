using Ephyx.Application.DTOs;
using Ephyx.Application.Interfaces;
using Ephyx.Domain.Entities;
using Ephyx.Domain.Interfaces;

namespace Ephyx.Application.Services;

public class LessonService : ILessonService
{
    private readonly ILessonRepository _lessonRepository;
    private readonly ICourseRepository _courseRepository;

    public LessonService(ILessonRepository lessonRepository, ICourseRepository courseRepository)
    {
        _lessonRepository = lessonRepository;
        _courseRepository = courseRepository;
    }

    public async Task<LessonDto?> GetByIdAsync(Guid id)
    {
        var lesson = await _lessonRepository.GetByIdAsync(id);
        return lesson != null ? MapToDto(lesson) : null;
    }

    public async Task<IEnumerable<LessonDto>> GetByCourseIdAsync(Guid courseId)
    {
        var lessons = await _lessonRepository.GetByCourseIdAsync(courseId);
        return lessons.Select(MapToDto).OrderBy(l => l.Order);
    }

    public async Task<LessonDto> CreateAsync(Guid courseId, CreateLessonDto dto)
    {
        var course = await _courseRepository.GetByIdAsync(courseId);
        if (course == null)
            throw new InvalidOperationException($"Course with ID {courseId} not found.");

        // Check if order already exists
        if (await _lessonRepository.OrderExistsInCourseAsync(courseId, dto.Order, null))
        {
            throw new InvalidOperationException($"A lesson with order {dto.Order} already exists in this course.");
        }

        var lesson = new Lesson
        {
            Id = Guid.NewGuid(),
            CourseId = courseId,
            Title = dto.Title,
            Content = dto.Content,
            Duration = dto.Duration,
            Order = dto.Order,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        var created = await _lessonRepository.AddAsync(lesson);
        return MapToDto(created);
    }

    public async Task<LessonDto?> UpdateAsync(Guid id, UpdateLessonDto dto)
    {
        var lesson = await _lessonRepository.GetByIdAsync(id);
        if (lesson == null) return null;

        // Check if order already exists (excluding current lesson)
        if (await _lessonRepository.OrderExistsInCourseAsync(lesson.CourseId, dto.Order, id))
        {
            throw new InvalidOperationException($"A lesson with order {dto.Order} already exists in this course.");
        }

        lesson.Title = dto.Title;
        lesson.Content = dto.Content;
        lesson.Duration = dto.Duration;
        lesson.Order = dto.Order;
        lesson.UpdatedAt = DateTime.UtcNow;

        await _lessonRepository.UpdateAsync(lesson);
        return MapToDto(lesson);
    }

    public async Task<bool> DeleteAsync(Guid id)
    {
        var lesson = await _lessonRepository.GetByIdAsync(id);
        if (lesson == null) return false;

        await _lessonRepository.DeleteAsync(id);
        return true;
    }

    public async Task<bool> ReorderAsync(Guid id, ReorderLessonDto dto)
    {
        var lesson = await _lessonRepository.GetByIdAsync(id);
        if (lesson == null) return false;

        var lessons = (await _lessonRepository.GetByCourseIdAsync(lesson.CourseId))
            .OrderBy(l => l.Order)
            .ToList();

        var currentIndex = lessons.FindIndex(l => l.Id == id);
        if (currentIndex == -1) return false;

        int targetIndex;
        if (dto.Direction.ToLower() == "up")
        {
            if (currentIndex == 0) return true; // Already at top
            targetIndex = currentIndex - 1;
        }
        else if (dto.Direction.ToLower() == "down")
        {
            if (currentIndex == lessons.Count - 1) return true; // Already at bottom
            targetIndex = currentIndex + 1;
        }
        else
        {
            return false;
        }

        // Swap orders
        var currentOrder = lessons[currentIndex].Order;
        var targetOrder = lessons[targetIndex].Order;

        lessons[currentIndex].Order = targetOrder;
        lessons[targetIndex].Order = currentOrder;

        var lessonsToUpdate = new List<Lesson> 
        { 
            lessons[currentIndex], 
            lessons[targetIndex] 
        };

        await _lessonRepository.UpdateMultipleAsync(lessonsToUpdate);

        return true;
    }

    private static LessonDto MapToDto(Lesson lesson)
    {
        return new LessonDto(
            lesson.Id,
            lesson.CourseId,
            lesson.Title,
            lesson.Content,
            lesson.Duration,
            lesson.Order,
            lesson.CreatedAt,
            lesson.UpdatedAt
        );
    }
}
