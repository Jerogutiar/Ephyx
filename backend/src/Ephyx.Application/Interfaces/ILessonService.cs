using Ephyx.Application.DTOs;

namespace Ephyx.Application.Interfaces;

public interface ILessonService
{
    Task<LessonDto?> GetByIdAsync(Guid id);
    Task<IEnumerable<LessonDto>> GetByCourseIdAsync(Guid courseId);
    Task<LessonDto> CreateAsync(Guid courseId, CreateLessonDto dto);
    Task<LessonDto?> UpdateAsync(Guid id, UpdateLessonDto dto);
    Task<bool> DeleteAsync(Guid id);
    Task<bool> ReorderAsync(Guid id, ReorderLessonDto dto);
}
