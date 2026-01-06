using Ephyx.Domain.Enums;

namespace Ephyx.Application.DTOs;

public record CourseDto(
    Guid Id,
    string Title,
    string Description,
    string? ImageUrl,
    string? Category,
    string? Instructor,
    string? Duration,
    string? Level,
    CourseStatus Status,
    DateTime CreatedAt,
    DateTime UpdatedAt
);

public record CourseSummaryDto(
    Guid Id,
    string Title,
    string? Description,
    string? ImageUrl,
    string? Category,
    string? Instructor,
    string? Duration,
    string? Level,
    CourseStatus Status,
    int TotalLessons,
    DateTime LastModified
);

public record CreateCourseDto(
    string Title,
    string? Description = null,
    string? ImageUrl = null,
    string? Category = null,
    string? Instructor = null,
    string? Duration = null,
    string? Level = null
);

public record UpdateCourseDto(
    string Title,
    string? Description = null,
    string? ImageUrl = null,
    string? Category = null,
    string? Instructor = null,
    string? Duration = null,
    string? Level = null
);

public record LessonDto(
    Guid Id,
    Guid CourseId,
    string Title,
    string? Content,
    string? Duration,
    int Order,
    DateTime CreatedAt,
    DateTime UpdatedAt
);

public record CreateLessonDto(
    string Title,
    int Order,
    string? Content = null,
    string? Duration = null
);

public record UpdateLessonDto(
    string Title,
    int Order,
    string? Content = null,
    string? Duration = null
);

public record ReorderLessonDto(
    string Direction
);

public record PaginatedResult<T>(
    IEnumerable<T> Items,
    int TotalCount,
    int Page,
    int PageSize,
    int TotalPages
);
