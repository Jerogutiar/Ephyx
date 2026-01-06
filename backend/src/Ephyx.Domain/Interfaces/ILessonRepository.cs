using Ephyx.Domain.Entities;

namespace Ephyx.Domain.Interfaces;

public interface ILessonRepository
{
    Task<Lesson?> GetByIdAsync(Guid id);
    Task<IEnumerable<Lesson>> GetByCourseIdAsync(Guid courseId);
    Task<bool> OrderExistsInCourseAsync(Guid courseId, int order, Guid? excludeLessonId = null);
    Task<int> GetNextOrderForCourseAsync(Guid courseId);
    Task<Lesson> AddAsync(Lesson lesson);
    Task UpdateAsync(Lesson lesson);
    Task DeleteAsync(Guid id);
    Task UpdateMultipleAsync(IEnumerable<Lesson> lessons);
}
