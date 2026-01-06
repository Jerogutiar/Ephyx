using Ephyx.Application.DTOs;
using Ephyx.Domain.Entities;
using Ephyx.Domain.Enums;

namespace Ephyx.Application.Interfaces;

public interface ICourseService
{
    Task<CourseDto?> GetByIdAsync(Guid id);
    Task<PaginatedResult<CourseSummaryDto>> SearchAsync(string? query, CourseStatus? status, int page, int pageSize);
    Task<CourseSummaryDto?> GetSummaryAsync(Guid id);
    Task<CourseDto> CreateAsync(CreateCourseDto dto);
    Task<CourseDto?> UpdateAsync(Guid id, UpdateCourseDto dto);
    Task<bool> DeleteAsync(Guid id);
    Task<bool> PublishAsync(Guid id);
    Task<bool> UnpublishAsync(Guid id);
}
