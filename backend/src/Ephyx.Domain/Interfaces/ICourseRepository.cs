using Ephyx.Domain.Entities;
using Ephyx.Domain.Enums;

namespace Ephyx.Domain.Interfaces;

public interface ICourseRepository
{
    Task<Course?> GetByIdAsync(Guid id);
    Task<Course?> GetByIdWithLessonsAsync(Guid id);
    Task<IEnumerable<Course>> GetAllAsync();
    Task<(IEnumerable<Course> Courses, int TotalCount)> SearchAsync(
        string? query, 
        CourseStatus? status, 
        int page, 
        int pageSize);
    Task<Course> AddAsync(Course course);
    Task UpdateAsync(Course course);
    Task DeleteAsync(Guid id);
}
