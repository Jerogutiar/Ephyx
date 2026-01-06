using Ephyx.Application.DTOs;
using Ephyx.Application.Interfaces;
using Ephyx.Domain.Entities;
using Ephyx.Domain.Enums;
using Ephyx.Domain.Interfaces;

namespace Ephyx.Application.Services;

public class CourseService : ICourseService
{
    private readonly ICourseRepository _courseRepository;

    public CourseService(ICourseRepository courseRepository)
    {
        _courseRepository = courseRepository;
    }

    public async Task<IEnumerable<CourseDto>> GetAllAsync()
    {
        var courses = await _courseRepository.GetAllAsync();
        return courses.Select(MapToDto);
    }

    public async Task<CourseDto?> GetByIdAsync(Guid id)
    {
        var course = await _courseRepository.GetByIdAsync(id);
        return course != null ? MapToDto(course) : null;
    }

    public async Task<CourseSummaryDto?> GetSummaryAsync(Guid id)
    {
        var course = await _courseRepository.GetByIdWithLessonsAsync(id);
        if (course == null) return null;

        var activeLessons = course.Lessons.Count(l => !l.IsDeleted);
        var lastModified = course.Lessons.Any() 
            ? new[] { course.UpdatedAt }.Concat(course.Lessons.Select(l => l.UpdatedAt)).Max()
            : course.UpdatedAt;

        return new CourseSummaryDto(
            course.Id,
            course.Title,
            course.Description,
            course.ImageUrl,
            course.Category,
            course.Instructor,
            course.Duration,
            course.Level,
            course.Status,
            activeLessons,
            lastModified
        );
    }

    public async Task<PaginatedResult<CourseSummaryDto>> SearchAsync(string? query, CourseStatus? status, int page, int pageSize)
    {
        var (courses, totalCount) = await _courseRepository.SearchAsync(query, status, page, pageSize);
        
        var items = new List<CourseSummaryDto>();
        foreach (var course in courses)
        {
            var courseWithLessons = await _courseRepository.GetByIdWithLessonsAsync(course.Id);
            if (courseWithLessons != null)
            {
                var activeLessons = courseWithLessons.Lessons.Count(l => !l.IsDeleted);
                var lastModified = courseWithLessons.Lessons.Any() 
                    ? new[] { courseWithLessons.UpdatedAt }.Concat(courseWithLessons.Lessons.Select(l => l.UpdatedAt)).Max()
                    : courseWithLessons.UpdatedAt;

                items.Add(new CourseSummaryDto(
                    courseWithLessons.Id,
                    courseWithLessons.Title,
                    courseWithLessons.Description,
                    courseWithLessons.ImageUrl,
                    courseWithLessons.Category,
                    courseWithLessons.Instructor,
                    courseWithLessons.Duration,
                    courseWithLessons.Level,
                    courseWithLessons.Status,
                    activeLessons,
                    lastModified
                ));
            }
        }

        var totalPages = (int)Math.Ceiling((double)totalCount / pageSize);

        return new PaginatedResult<CourseSummaryDto>(items, totalCount, page, pageSize, totalPages);
    }

    public async Task<CourseDto> CreateAsync(CreateCourseDto dto)
    {
        var course = new Course
        {
            Id = Guid.NewGuid(),
            Title = dto.Title,
            Description = dto.Description ?? string.Empty,
            ImageUrl = dto.ImageUrl,
            Category = dto.Category,
            Instructor = dto.Instructor,
            Duration = dto.Duration,
            Level = dto.Level,
            Status = CourseStatus.Draft,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        await _courseRepository.AddAsync(course);
        return MapToDto(course);
    }

    public async Task<CourseDto?> UpdateAsync(Guid id, UpdateCourseDto dto)
    {
        var course = await _courseRepository.GetByIdAsync(id);
        if (course == null) return null;

        course.Title = dto.Title;
        course.Description = dto.Description ?? course.Description;
        course.ImageUrl = dto.ImageUrl ?? course.ImageUrl;
        course.Category = dto.Category ?? course.Category;
        course.Instructor = dto.Instructor ?? course.Instructor;
        course.Duration = dto.Duration ?? course.Duration;
        course.Level = dto.Level ?? course.Level;
        course.UpdatedAt = DateTime.UtcNow;

        await _courseRepository.UpdateAsync(course);
        return MapToDto(course);
    }

    public async Task<bool> DeleteAsync(Guid id)
    {
        var course = await _courseRepository.GetByIdAsync(id);
        if (course == null) return false;

        await _courseRepository.DeleteAsync(id);
        return true;
    }

    public async Task<bool> PublishAsync(Guid id)
    {
        var course = await _courseRepository.GetByIdWithLessonsAsync(id);
        if (course == null) return false;

        if (!course.CanPublish())
        {
            throw new InvalidOperationException("Cannot publish a course without at least one active lesson.");
        }

        course.Publish();
        await _courseRepository.UpdateAsync(course);
        return true;
    }

    public async Task<bool> UnpublishAsync(Guid id)
    {
        var course = await _courseRepository.GetByIdAsync(id);
        if (course == null) return false;

        course.Unpublish();
        await _courseRepository.UpdateAsync(course);
        return true;
    }

    private static CourseDto MapToDto(Course course)
    {
        return new CourseDto(
            course.Id,
            course.Title,
            course.Description,
            course.ImageUrl,
            course.Category,
            course.Instructor,
            course.Duration,
            course.Level,
            course.Status,
            course.CreatedAt,
            course.UpdatedAt
        );
    }
}
